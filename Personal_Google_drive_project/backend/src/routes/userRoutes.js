import express from 'express';
import usersData from '../../data/usersDB.json' with {type: 'json'};
import directoriesData from '../../data/directoriesDB.json' with {type: 'json'}
import { DIRECTORIES_DB_PATH, USERS_DB_PATH } from '../config/path.js'
import { writeFile } from 'node:fs/promises';

const userRouter = express.Router();

// create user
userRouter.post('/', async (req, res, next) => {
    // we can do input validation here
    const {email, password, username} = req.body;

    // validation is left

    const userID = crypto.randomUUID();
    const rootDirID = crypto.randomUUID();

    usersData.push({
        userID,
        username,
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

export default userRouter