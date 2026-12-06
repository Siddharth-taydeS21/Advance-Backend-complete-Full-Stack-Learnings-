import express from 'express';
import cors from 'cors'
import DirectoryRouter from './routes/directoryRoutes.js';
import filesRouter from './routes/fileRoutes.js';
import userRouter from './routes/userRoutes.js';

const app = express();
app.use(cors())
app.use(express.json())

app.use((err, req, res, next) => {
    res.status(err.statusCode  || 500).json({ 
        message: 'Something went wrong'
    })
})

app.use('/directory', DirectoryRouter)
app.use('/file', filesRouter)
app.use('/user', userRouter)

app.listen(4000, () => {
    console.log('Server is running on port 4000')
})