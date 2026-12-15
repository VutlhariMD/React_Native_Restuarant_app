import express from 'express'
import cors from 'cors';
import foodRoutes from './routes/food';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/foods', foodRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});