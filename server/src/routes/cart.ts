
import { Router, type Request, type Response } from 'express';
import { pool } from '../config/db.js';

const router = Router();




router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const result = await pool.query(
      `SELECT
          cart_items.id,
          cart_items.food_item_id,
          food_items.name,
          food_items.description,
          food_items.price,
          food_items.image_url,
          cart_items.quantity,
          (food_items.price * cart_items.quantity) AS subtotal
       FROM cart_items
       JOIN food_items
       ON cart_items.food_item_id = food_items.id
       WHERE cart_items.user_id = $1
       ORDER BY cart_items.id DESC`,
      [userId]
    );

    const total = result.rows.reduce(
      (sum, item) => sum + Number(item.subtotal),
      0
    );

    res.json({
      cart: result.rows,
      total,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to load cart',
    });
  }
});


router.post('/', async (req: Request, res: Response) => {
  const { food_item_id, quantity } = req.body;
  const userId = (req as any).user.id;

  if (!food_item_id || !Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({
      message: 'Valid food item and quantity are required',
    });
    return;
  }

  try {
    const food = await pool.query(
      `SELECT id FROM food_items
       WHERE id = $1 AND available = TRUE`,
      [food_item_id]
    );

    if (!food.rows[0]) {
      res.status(404).json({
        message: 'Food item not found or unavailable',
      });
      return;
    }

    const result = await pool.query(
      `INSERT INTO cart_items (user_id, food_item_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, food_item_id)
       DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
       RETURNING *`,
      [userId, food_item_id, quantity]
    );

    res.status(201).json({
      message: 'Item added to cart successfully',
      cartItem: result.rows[0],
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to add item to cart',
    });
  }
});


router.put('/:id', async (req: Request, res: Response) => {
  const { quantity } = req.body;
  const userId = (req as any).user.id;

  if (!Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({
      message: 'Quantity must be at least 1',
    });
    return;
  }

  try {
    const result = await pool.query(
      `UPDATE cart_items
       SET quantity = $1
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [quantity, req.params.id, userId]
    );

    if (!result.rows[0]) {
      res.status(404).json({
        message: 'Cart item not found',
      });
      return;
    }

    res.json({
      message: 'Cart quantity updated successfully',
      cartItem: result.rows[0],
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to update cart',
    });
  }
});


router.delete('/:id', async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  try {
    const result = await pool.query(
      `DELETE FROM cart_items
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, userId]
    );

    if (!result.rows[0]) {
      res.status(404).json({
        message: 'Cart item not found',
      });
      return;
    }

    res.json({
      message: 'Item removed from cart successfully',
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to remove cart item',
    });
  }
});


router.delete('/', async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  try {
    await pool.query(
      `DELETE FROM cart_items
       WHERE user_id = $1`,
      [userId]
    );

    res.json({
      message: 'Cart cleared successfully',
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to clear cart',
    });
  }
});

export default router;
