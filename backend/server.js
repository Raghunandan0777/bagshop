import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/user.routes.js';
import cookieParser from "cookie-parser";
import connectCloudinary from './config/cloudinary.js';
import productRoutes from './routes/product.routes.js';
import cartRouter from './routes/cart.route.js';
import orderRoutes from './routes/order.route.js';





// api config
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// middlware
app.use(express.json());
app.use(cors());
app.use(cookieParser());
 connectDB();
 connectCloudinary();

// api endpoint
app.use('/user', userRoutes);
app.use('/product', productRoutes);
app.use('/order', orderRoutes);
app.use('/cart', cartRouter);


app.get ('/', (req, res) => {
    res.send('API is running....');
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))




