import express from 'express';
import { rm} from 'node:fs/promises';
import { ObjectId } from 'mongodb'
import { STORAGE_DIR_PATH } from '../config/path.js';
import ValidateIdMiddleware from '../middlewares/validateIdMiddleware.js';

const DirectoryRouter = express.Router()

// validation check for invalid id params
DirectoryRouter.param('dirID', ValidateIdMiddleware);
DirectoryRouter.param('id', ValidateIdMiddleware);

// create directory 
DirectoryRouter.post('{/:dirID}', async (req, res, next) => {
    const user = req.user;
    const db = req.db;
    const dirsCollection = db.collection('directories');
    const name = req.headers.dirname;
    const parentDirID = req.params.dirID ? new ObjectId(req.params.dirID) : user.rootDirID;

    try {
        // if user is not authorized
        const parentDir = await dirsCollection.findOne({ _id: parentDirID });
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
    const id = req.params.id ? new ObjectId(req.params.id) : user.rootDirID;

    try {
        // if directory not exists
        const dirData = await dirsCollection.findOne({ _id: id });
        // console.log(dirData)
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
        newDirData.files = (await filesCollection.find({ parentDirID: id }, { projection: { name: 1 } }).toArray()).map(({ _id, name }) => ({ id: _id, name }))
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
    const dirID = new ObjectId(req.params.dirID);
    const { newDirName: newName } = req.body;

    try {
        // if directory not found
        const dirData = await dirsCollection.findOne({ _id: dirID });
        if (!dirData) return res.status(404).json({ message: 'Directory not found' })

        // if directory found but user is not authorized
        if (dirData.userID.toString() !== user._id.toString()) {
            return res.status(401).json({ error: 'Unauthorized directory rename Action..' })
        }

        await dirsCollection.updateOne({ _id: dirID }, { $set: { name: newName } })
        return res.status(200).json({ message: 'Folder renamed successfully.' })
    } catch (err) {
        next(err)
    }
})

// delete directory 
DirectoryRouter.delete('/:dirID', async (req, res, next) => {
    const user = req.user;
    const dirID = new ObjectId(req.params.dirID);
    const db = req.db;
    const filesCollection = db.collection('files');
    const dirsCollection = db.collection('directories');

    try {
        // user validation check  
        const dirData = await dirsCollection.findOne({ _id: dirID, userID: user._id });
        if (!dirData) {
            return res.status(404).json({ error: 'Directory Not found or You do not have access to it.' })
        }
        
        // RECURSIVE DELETE FUNCTIONALITY
        let filesToDelete = [];
        let dirsToDelete = [];
        async function removeChildItems(DirID) {
            const childFiles = await filesCollection.find({ parentDirID: DirID }, {projection: { name: 1, extension_name: 1 }}).toArray()
            const childDirs = await dirsCollection.find({ parentDirID: DirID }, { projection: { _id: 1 } }).toArray();

            for await (const file of childFiles){
                // collecting all child files for bulk delete
                filesToDelete.push(file._id);
                await rm(`${STORAGE_DIR_PATH}/${file._id}${file.extension_name}`);
            }

            for await (const dir of childDirs){
                // collecting all child directories for bulk delete
                dirsToDelete.push(dir._id);
                await removeChildItems(dir._id.toString())
            }
        }
        await removeChildItems(dirID);
        
        // Deleting all collected files and directories
        dirsToDelete.push(dirID) // adding the current directory in to bulk delete array
        await filesCollection.deleteMany({_id: {$in: filesToDelete}})
        await dirsCollection.deleteMany({_id: {$in: dirsToDelete}})

        return res.status(201).json({ message: 'Directory deleted successfully.' });
    } catch (error) {
        next(error)
    }
})

export default DirectoryRouter;

