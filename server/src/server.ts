import express from 'express'
import 'dotenv/config';
import cors from 'cors';
import foodRoutes from './routes/food';
import cartRoutes from './routes/cart';
import categoryRoutes from './routes/category';
import orderRoutes from './routes/order';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/foods', foodRoutes);
app.use('/api/carts',cartRoutes);
app.use('/api/orders',orderRoutes);
app.use('/api/categories',categoryRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});