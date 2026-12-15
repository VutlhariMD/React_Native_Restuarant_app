
import { Router, type Request, type Response } from 'express';
import { pool } from '../config/db'


const router = Router();


// Place the  order
router.post('/', async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { delivery_address } = req.body;

    if (!delivery_address || !delivery_address.trim()) {
        res.status(400).json({
            message: 'Delivery address is required',
        });
        return;
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // Get customer order
        const cartResult = await client.query(
            `SELECT
          cart_items.food_item_id,
          cart_items.quantity,
          food_items.price,
          food_items.available
       FROM cart_items
       JOIN food_items
       ON cart_items.food_item_id = food_items.id
       WHERE cart_items.user_id = $1
       FOR UPDATE OF cart_items`,
            [userId]
        );

        if (cartResult.rows.length === 0) {
            await client.query('ROLLBACK');

            res.status(400).json({
                message: 'Your cart is empty',
            });
            return;
        }

        //Check if the food is available
        const unavailableItem = cartResult.rows.find(
            (item) => !item.available
        );

        if (unavailableItem) {
            await client.query('ROLLBACK');

            res.status(400).json({
                message: 'Some food items are unavailable',
            });
            return;
        }

        //calculate the total
        const subtotal = cartResult.rows.reduce(
            (sum, item) =>
                sum + Number(item.price) * Number(item.quantity),
            0
        );

        const deliveryFee = 30;
        const total = subtotal + deliveryFee;

        // Create an order
        const orderResult = await client.query(
            `INSERT INTO orders
       (user_id, total, delivery_fee, delivery_address, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
            [
                userId,
                total,
                deliveryFee,
                delivery_address.trim(),
                'Processing',
            ]
        );

        const order = orderResult.rows[0];

        // Add order items
        for (const item of cartResult.rows) {
            await client.query(
                `INSERT INTO order_items
         (order_id, food_item_id, quantity, unit_price)
         VALUES ($1, $2, $3, $4)`,
                [
                    order.id,
                    item.food_item_id,
                    item.quantity,
                    item.price,
                ]
            );
        }

        // clear the customer order
        await client.query(
            `DELETE FROM cart_items
       WHERE user_id = $1`,
            [userId]
        );

        await client.query('COMMIT');

        res.status(201).json({
            message: 'Order placed successfully',
            order,
        });

    } catch (err) {
        await client.query('ROLLBACK');

        console.error(err);

        res.status(500).json({
            message: 'Failed to place order',
        });

    } finally {
        client.release();
    }
});

// get all the customers order
router.get('/', async (req: Request, res: Response) => {
    const userId = (req as any).user.id;

    try {
        const result = await pool.query(
            `SELECT *
       FROM orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
            [userId]
        );

        res.json({
            orders: result.rows,
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'Failed to retrieve orders',
        });
    }
});

// get one order and the items it has
router.get('/:id', async (req: Request, res: Response) => {
    const userId = (req as any).user.id;

    try {
        const orderResult = await pool.query(
            `SELECT *
       FROM orders
       WHERE id = $1 AND user_id = $2`,
            [req.params.id, userId]
        );

        if (!orderResult.rows[0]) {
            res.status(404).json({
                message: 'Order not found',
            });
            return;
        }

        const itemsResult = await pool.query(
            `SELECT
          order_items.*,
          food_items.name,
          food_items.image_url
       FROM order_items
       JOIN food_items
       ON order_items.food_item_id = food_items.id
       WHERE order_items.order_id = $1`,
            [req.params.id]
        );

        res.json({
            order: orderResult.rows[0],
            items: itemsResult.rows,
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'Failed to retrieve order details',
        });
    }
});

// cancel the customer order
router.patch('/:id/cancel', async (req: Request, res: Response) => {
    const userId = (req as any).user.id;

    try {
        const result = await pool.query(
            `UPDATE orders
       SET status = 'Cancelled'
       WHERE id = $1
       AND user_id = $2
       AND status = 'Processing'
       RETURNING *`,
            [req.params.id, userId]
        );

        if (!result.rows[0]) {
            res.status(400).json({
                message: 'Order cannot be cancelled or was not found',
            });
            return;
        }

        res.json({
            message: 'Order cancelled successfully',
            order: result.rows[0],
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'Failed to cancel order',
        });
    }
});

// Update the customer order status
router.patch(
    '/:id/status',
    async (req: Request, res: Response) => {
        const { status } = req.body;

        const allowedStatuses = [
            'Processing',
            'Preparing',
            'Completed',
            'Cancelled',
        ];

        if (!allowedStatuses.includes(status)) {
            res.status(400).json({
                message: 'Invalid order status',
            });
            return;
        }

        try {
            const result = await pool.query(
                `UPDATE orders
         SET status = $1
         WHERE id = $2
         RETURNING *`,
                [status, req.params.id]
            );

            if (!result.rows[0]) {
                res.status(404).json({
                    message: 'Order not found',
                });
                return;
            }

            res.json({
                message: 'Order status updated successfully',
                order: result.rows[0],
            });

        } catch (err) {
            console.error(err);

            res.status(500).json({
                message: 'Failed to update order status',
            });
        }
    }
);

export default router;
