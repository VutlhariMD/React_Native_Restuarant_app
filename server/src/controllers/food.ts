import {Router ,type Request, type Response } from 'express';
import{ pool} from '../config/db'
import { json } from 'node:stream/consumers';


const router =Router();
//Get all the food
router.get('/', async (req: Request,res: Response)=> {


try{
 const result= await pool.query(
    `SELECT * FROM food_items WHERE available= TRUE ORDER BY id ASC`
 );
 if(!result.rows[0]){
    res.status(404).json({message: 'Food not found'})
 }
 res.json({food: result.rows[0]})

}catch(err){
    console.error(err);
    res.status(500).json({message:'Failed to load available food'})
}})

//Get only one food item

router.get('/:id',async (req: Request,res: Response)=> {
   try{
      const result= await pool.query(`SELECT FROM food_items WHERE id= $1 AND available=TRUE`, [req.params.id]);
      if(!result.rows[0]){
         res.status(404).json({message: `Food item not found`});
         return;
      }
      res.json({food: result.rows[0]});

   }catch(err){
      console.error(err);
      res.status(500).json({message : 'Failed to load one item'})
   }

})
//Add food item
router.post('/', async(req: Request,res: Response)=>{
   const{ categoryId,name,description, price, imageUrl,sides,extras} = req.body;

  if (!categoryId || !name || price == null) {
    res.status(400).json({
      message: 'Category, name, and price are required',
    });
    return;
  }
  if (Number(price) < 0 || !Number.isFinite(Number(price))) {
    res.status(400).json({ message: 'Invalid food price' });
    return;
  }
  try {
    const result = await pool.query(
      `INSERT INTO food_items
       (category_id, name, description, price, image_url, sides, extras, available)
       VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE)
       RETURNING *`,
      [
        categoryId,
        name,
        description || null,
        price,
        imageUrl || null,
        sides || [],
        JSON.stringify(extras || []),
      ]
    );

    res.status(201).json({
      message: 'Food item added successfully',
      food: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add food item' });
  }

});
router.put('/:id', async (req: Request, res: Response) => {
  const { categoryId,name,description,price,imageUrl, sides,extras, available,} = req.body;

  try {
    const result = await pool.query(
      `UPDATE food_items
       SET category_id = COALESCE($1, category_id),
           name = COALESCE($2, name),
           description = COALESCE($3, description),
           price = COALESCE($4, price),
           image_url = COALESCE($5, image_url),
           sides = COALESCE($6, sides),
           extras = COALESCE($7::jsonb, extras),
           available = COALESCE($8, available)
       WHERE id = $9
       RETURNING *`,
      [
        categoryId ?? null,
        name ?? null,
        description ?? null,
        price ?? null,
        imageUrl ?? null,
        sides ?? null,
        extras == null ? null : JSON.stringify(extras),
        available ?? null,
        req.params.id,
      ]
    );

    if (!result.rows[0]) {
      res.status(404).json({ message: 'Food item not found' });
      return;
    }

    res.json({
      message: 'Food item updated successfully',
      food: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update food item' });
  }
});

//Delete the food item
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `DELETE FROM food_items
       WHERE id = $1
       RETURNING id`,
      [req.params.id]
    );

    if (!result.rows[0]) {
      res.status(404).json({ message: 'Food item not found' });
      return;
    }

    res.json({ message: 'Food item deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete food item' });
  }
});

export default router;



