import express from 'express';
import { connectDB } from './config/db.config.js';
import dotenv from 'dotenv';
import authRoutes from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
dotenv.config();

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies
app.use(cookieParser()); // Middleware to parse cookies
app.use(cors({
  origin: 'http://localhost:5173', // your frontend URL
  credentials: true // if you use cookies
}));

app.get('/', (req, res) => {
    res.send('Hello, Tasko!!!!'); 
});

connectDB();

app.use("/api/auth", authRoutes)

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}); 
