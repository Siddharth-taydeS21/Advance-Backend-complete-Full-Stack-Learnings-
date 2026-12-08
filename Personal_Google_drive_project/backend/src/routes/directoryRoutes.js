import express from 'express';
import { rm, writeFile } from 'node:fs/promises';

import directoriesData from '../../data/directoriesDB.json' with {type: 'json'}
import filesData from '../../data/filesDB.json' with {type: 'json'};
import { DIRECTORIES_DB_PATH, FILES_DB_PATH, STORAGE_DIR_PATH } from '../config/path.js';
import ValidateIdMiddleware from '../middlewares/validateIdMiddleware.js';

const DirectoryRouter = express.Router()

// validation check for invalid id params
DirectoryRouter.param('parentdirid', ValidateIdMiddleware);
DirectoryRouter.param('id', ValidateIdMiddleware);

// create directory 
DirectoryRouter.post('{/:dirID}', async (req, res, next) => {
    const user = req.user;
    const name = req.headers.dirname;
    const parentDirID = req.params.dirID || user.rootDirID;

    // if user is not authorized
    const parentDir = directoriesData.find((dir) => dir.id === parentDirID);
    if (parentDir.userID !== user.userID) {
        return res.status(401).json({ error: 'Unauthorized directory access Action..' })
    }

    const id = crypto.randomUUID();
    const neWDir = {
        id,
        name,
        parentDirID,
        userID: user.userID,
        files: [],
        directories: []
    }
    parentDir.directories.push(id);
    directoriesData.push(neWDir)
    try {
        await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData))
        return res.status(200).json({ message: 'Folder created successfully.' })
    } catch (err) {
        next(err)
    }
})

// read directory 
DirectoryRouter.get('{/:id}', async (req, res) => {
    // console.log('cookies: ', req.cookies)
    const user = req.user; // prachi id
    const { id } = req.params; // sidd dir id
    let dirData = {};
    if (!id) {
        const userRootDir = directoriesData.find((dir) => dir.id === user.rootDirID)
        dirData = { ...userRootDir };
    } else {
        dirData = { ...directoriesData.find((dir) => dir.id === id) };

        // if user is not authorized
        if (dirData.userID !== user.userID) {
            return res.status(404).json({ error: 'Unauthorized directory access Action..' })
        }
    }

    if (Object.keys(dirData).length === 0) {
        return res.status(404).json({ message: 'folder not found.' })
    } else {
        dirData.files = dirData.files.map((fileId) => {
            return filesData.find(file => file.id === fileId)
        })
        dirData.directories = dirData.directories.map((dirId) => {
            const dir = directoriesData.find(dir => dir.id === dirId);
            if (!dir) {
                return;
            } else {
                const { id, name } = dir;
                return { id, name }
            }
        })
        return res.status(200).json(dirData);
    }
})

// update directory 
DirectoryRouter.patch('/:dirID', async (req, res, next) => {
    const user = req.user;
    const dirID = req.params.dirID;
    const { newDirName: newName } = req.body;
    const dirData = directoriesData.find(dir => dir.id === dirID);

    // if directory not found
    if (!dirData) return res.status(404).json({ message: 'Directory not found' })

    // if directory found but user is not authorized
    if (dirData.userID !== user.userID) {
        return res.status(401).json({ error: 'Unauthorized directory rename Action..' })
    }
    dirData.name = newName;
    try {
        await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData))
        return res.status(200).json({ message: 'Folder renamed successfully.' })
    } catch (err) {
        next(err)
    }
})

// delete directory 
DirectoryRouter.delete('/:dirID', async (req, res, next) => {
    const user = req.user;
    const { dirID } = req.params;
    const dirData = directoriesData.find(dir => dir.id === dirID);

    if (!dirData) {
        return res.status(404).json({ message: 'Directory not found' });
    }

    // if directory found but user is not authorized
    if (dirData.userID !== user.userID) {
        return res.status(401).json({ error: 'Unauthorized directory delete Action..' })
    }

    await removeChildItems(dirData);

    try {
        await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData))
        await writeFile(`${FILES_DB_PATH}`, JSON.stringify(filesData))
        return res.status(200).json({ message: 'Folder deleted successfully.' })
    } catch (err) {
        next(err)
    }
})

// RECURSIVE DELETE FUNCTIONALITY
async function removeChildItems(dirData) {
    for (const chidDirId of [...dirData.directories]) {
        const childDirs = directoriesData.find(dir => dir.id === chidDirId);
        await removeChildItems(childDirs);
    }

    // RECURSIVE FILE DELETION 
    for (const chidFileId of [...dirData.files]) {
        const childFileIndex = filesData.findIndex(file => file.id === chidFileId)
        const childFile = filesData[childFileIndex];

        // REMOVING FILE FROM PHYSICAL FILE STORAGE
        await rm(`${STORAGE_DIR_PATH}/${childFile.id}${childFile.extension_name}`);
        filesData.splice(childFileIndex, 1);
    }

    const parentDirID = dirData.parentDirID;
    const parentDir = directoriesData.find(dir => dir.id === parentDirID);
    const currentDirIndex = directoriesData.findIndex(dir => dir.id === dirData.id);

    // REMOVING CURRENT DIR ENTRY FROM ITS PARENT DIR
    if (parentDir) {
        parentDir.directories = parentDir.directories.filter(dirID => dirID !== dirData.id)
    }

    // REMOVING CURRENT DIR ENTRY FROM DIRS DB
    if (currentDirIndex !== -1) {
        directoriesData.splice(currentDirIndex, 1);
    }
}

export default DirectoryRouter;