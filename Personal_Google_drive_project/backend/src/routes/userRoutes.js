import express from 'express';
import usersData from '../../data/usersDB.json' with {type: 'json'};
import directoriesData from '../../data/directoriesDB.json' with {type: 'json'}
import { DIRECTORIES_DB_PATH, USERS_DB_PATH } from '../config/path.js'
import { writeFile } from 'node:fs/promises';
import checkAuth from '../middlewares/auth.js';

const userRouter = express.Router();

// create user
userRouter.post('/register', async (req, res, next) => {
    // we can do input validation here
    const {email, password, name} = req.body;

    // validation is left

    const userID = crypto.randomUUID();
    const rootDirID = crypto.randomUUID();

    usersData.push({
        userID,
        username: name,
        email,
        password,
        rootDirID,
    })

    directoriesData.push({
        id: rootDirID,
        name: `root-${email}`,
        userID,
        parentDirID: null,
        files: [],
        directories: [],
    })

    try {
        await writeFile(`${USERS_DB_PATH}`, JSON.stringify(usersData));
        await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData));
        return res.status(201).json({message: 'User registered successfully'})
    } catch (err) {
        next(err);
    }
})

// user login
userRouter.post('/login', async (req, res, next) => {
    const {password, email} = req.body;
    const user = usersData.find((user) => user.email === email);

    if (!user || user.password !== password) {
        return res.status(404).json({error: 'Invalid credentials'})
    }

    return res.cookie('uId', user.userID, {
        httpOnly: true,
        secure: true, 
        sameSite: 'none',
        maxAge: 1000 * 60 * 60 * 24,
    }).status(200).json({message: 'User loggedIn'})
})

// user verify
userRouter.get('/', checkAuth, (req, res) => {
  res.status(200).json({
    name: req.user.name,
    email: req.user.email,
  })
})

userRouter.post('/logout', (req, res) => {
  res.clearCookie('uId')
  res.status(204).end()
})

export default userRouter