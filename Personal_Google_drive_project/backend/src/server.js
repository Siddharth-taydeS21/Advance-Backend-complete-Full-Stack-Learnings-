import express from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser'
import DirectoryRouter from './routes/directoryRoutes.js';
import filesRouter from './routes/fileRoutes.js';
import userRouter from './routes/userRoutes.js';
import checkAuth from './middlewares/auth.js';
import { connectDB } from '../config/db.js';


try {
    const db = await connectDB();
    console.log('Database Connected..');

    const app = express(); 
    app.use(cors({
        origin: 'http://localhost:5173',
        credentials: true,
    }))
    app.use(cookieParser())
    app.use(express.json())
    
    app.use((err, req, res, next) => {
        return res.status(err.statusCode  || 500).json({ 
            error : err.message ? err.message : 'Something went wrong',
        })
    })

    app.use((req, res, next) => {
        req.db = db;
        next();
    })
    
    app.use('/directory', checkAuth, DirectoryRouter)
    app.use('/file', checkAuth, filesRouter)
    app.use('/user', userRouter)
    
    app.listen(4000, () => {
        console.log('Server is running on port 4000..')
    })
} catch (error) {
    console.log('Something went wrong while connecting with the Database!')
}