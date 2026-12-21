import express from 'express';
import { rm, writeFile } from 'node:fs/promises';
import { ObjectId } from 'mongodb'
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
    const db = req.db;
    const dirsCollection = db.collection('directories');
    const name = req.headers.dirname;
    const parentDirID = req.params.dirID || user.rootDirID.toString();

    try {
        // if user is not authorized
        const parentDir = await dirsCollection.findOne({ _id: new ObjectId(parentDirID) });
        if (parentDir.userID.toString() !== user._id.toString()) {
            return res.status(401).json({ error: 'Unauthorized directory access Action..' })
        }

        const neWDir = {
            name,
            parentDirID,
            userID: user._id
        }
        await dirsCollection.insertOne(neWDir);
        return res.status(200).json({ message: 'Folder created successfully.' })
    } catch (err) {
        next(err)
    }
})

// read directory 
DirectoryRouter.get('{/:id}', async (req, res, next) => {
    const user = req.user;
    const db = req.db;
    const dirsCollection = db.collection('directories');
    const filesCollection = db.collection('files');
    const id = req.params.id || user.rootDirID.toString();

    try {
        // if directory not exists
        const dirData = await dirsCollection.findOne({ _id: new ObjectId(id) });
        if (!dirData) {
            return res.status(404).json({ message: 'Directory Not found' })
        }

        // if user dose not own the directory   
        if (dirData.userID.toString() !== user._id.toString()) {
            return res.status(401).json({ message: 'Unauthorized directory access' })
        }

        const newDirData = { ...dirData };
        // find child directories logic;
        newDirData.directories = (await dirsCollection.find({ parentDirID: id }, { projection: { name: 1 } }).toArray()).map(({ _id, name }) => ({ id: _id, name }))
        newDirData.files = (await filesCollection.find({ parentDirId: id }, { projection: { name: 1 } }).toArray()).map(({ _id, name }) => ({ id: _id, name }))
        return res.status(200).json(newDirData);
    } catch (error) {
        next(error);
    }


})

// update directory 
DirectoryRouter.patch('/:dirID', async (req, res, next) => {
    const db = req.db;
    const dirsCollection = db.collection('directories');
    const user = req.user;
    const dirID = req.params.dirID;
    const { newDirName: newName } = req.body;

    try {
        // if directory not found
        const dirData = await dirsCollection.findOne({ _id: new ObjectId(dirID) });
        if (!dirData) return res.status(404).json({ message: 'Directory not found' })

        // if directory found but user is not authorized
        if (dirData.userID.toString() !== user._id.toString()) {
            return res.status(401).json({ error: 'Unauthorized directory rename Action..' })
        }
        
        await dirsCollection.updateOne({ _id: new ObjectId(dirID) }, { $set: { name: newName } })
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