
import { Router, type Request, type Response } from 'express';
import { pool } from '../config/db.js';


const router = Router();

//get all the categories
router.get('/', async (_req: Request, res: Response) => {
    try {
        const result = await pool.query(
            `SELECT *
       FROM categories
       ORDER BY id ASC`
        );

        res.json({ categories: result.rows });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Failed to load categories',
        });
    }
});

// get one category
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const result = await pool.query(
            `SELECT *
       FROM categories
       WHERE id = $1`,
            [req.params.id]
        );

        if (!result.rows[0]) {
            res.status(404).json({
                message: 'Category not found',
            });
            return;
        }

        res.json({ category: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Failed to load category',
        });
    }
});


// add category
router.post('/', async (req: Request, res: Response) => {
    const { name, imageUrl } = req.body;

    if (!name) {
        res.status(400).json({
            message: 'Category name is required',
        });
        return;
    }

    try {
        const result = await pool.query(
            `INSERT INTO categories (name, image_url)
       VALUES ($1, $2)
       RETURNING *`,
            [name, imageUrl || null]
        );

        res.status(201).json({
            message: 'Category added successfully',
            category: result.rows[0],
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Failed to add category',
        });
    }
});

// update category
router.put('/:id', async (req: Request, res: Response) => {
    const { name, imageUrl } = req.body;

    try {
        const result = await pool.query(
            `UPDATE categories
       SET name = COALESCE($1, name),
           image_url = COALESCE($2, image_url)
       WHERE id = $3
       RETURNING *`,
            [
                name ?? null,
                imageUrl ?? null,
                req.params.id,
            ]
        );

        if (!result.rows[0]) {
            res.status(404).json({
                message: 'Category not found',
            });
            return;
        }

        res.json({
            message: 'Category updated successfully',
            category: result.rows[0],
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Failed to update category',
        });
    }
});

// Delete category
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const result = await pool.query(
            `DELETE FROM categories
       WHERE id = $1
       RETURNING id`,
            [req.params.id]
        );

        if (!result.rows[0]) {
            res.status(404).json({
                message: 'Category not found',
            });
            return;
        }

        res.json({
            message: 'Category deleted successfully',
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Failed to delete category',
        });
    }
});

export default router;
