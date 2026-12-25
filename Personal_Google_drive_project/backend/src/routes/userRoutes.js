import express from 'express';
import checkAuth from '../middlewares/auth.js';
import { ObjectId } from 'mongodb';
import { client } from '../../config/db.js';

const userRouter = express.Router();

// create user
userRouter.post('/register', async (req, res, next) => {
    const db = req.db;
    const { email, password, name } = req.body;
    const session = client.startSession();
    try {
        const dirCollection = db.collection('directories');
        const usersCollection = db.collection('users');

        // if user already exists
        const foundUser = await usersCollection.findOne({ email });
        if (foundUser) {
            return res.status(409).json({
                message: 'A user with this email already exists.'
            })
        }

        // initializing a transaction 
        session.startTransaction();

        const userID = new ObjectId();

        const createdDirectory = await dirCollection.insertOne(
            {
                name: `root-${email}`,
                parentDirID: null,
                userID,
            },
            { session }
        )
        const rootDirID = createdDirectory.insertedId;

        await usersCollection.insertOne(
            {
                _id: userID,
                username: name,
                email,
                password,
                rootDirID,
            },
            { session }
        )
        // on transaction successful
        await session.commitTransaction()

        return res.status(201).json({ message: 'User registered successfully' })
    } catch (err) {
        await session.abortTransaction();
        if (err.errorResponse.code === 121) {
            console.dir(err)
            return res.status(400).json({ error: 'Error: Invalid Credentials, Please provide valid user information.' })
        } else {
            next(err);
        }
    }
})

// user login
userRouter.post('/login', async (req, res, next) => {
    const db = req.db;
    const { password, email } = req.body;
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ email, password });

    if (!user || user.password !== password) {
        return res.status(404).json({ error: 'Invalid credentials' })
    }

    return res.cookie('uId', user._id.toString(), {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: 1000 * 60 * 60 * 24,
    }).status(200).json({ message: 'User loggedIn' })
})

// user verify
userRouter.get('/', checkAuth, (req, res) => {
    res.status(200).json({
        name: req.user.name,
        email: req.user.email,
    })
})

// user logout
userRouter.post('/logout', (req, res) => {
    res.clearCookie('uId')
    res.status(204).end()
})

export default userRouter