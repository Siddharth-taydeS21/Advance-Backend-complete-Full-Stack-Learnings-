import express from 'express';
import { createWriteStream } from 'node:fs';
import { rename } from 'node:fs/promises';
import { rm } from 'node:fs/promises';
import path from 'node:path';
import { STORAGE_DIR_PATH } from '../config/path.js'
import ValidateIdMiddleware from '../middlewares/validateIdMiddleware.js';
import { ObjectId } from 'mongodb';

const filesRouter = express.Router();

// validation check for invalid id params
filesRouter.param('parentdirid', ValidateIdMiddleware);
filesRouter.param('id', ValidateIdMiddleware);

// Create Feature
filesRouter.post('{/:parentdirid}', async (req, res, next) => {
    const db = req.db;

    // adding the file in storage dir
    const user = req.user;
    const filename = req.headers.filename;
    const fileExtension = path.extname(filename)

    // if user is not authorized
    const parentDirId = req.params.parentdirid || user.rootDirID.toString();
    const parentDir = await db.collection('directories').findOne({_id: new ObjectId(parentDirId), userID: user._id})
    if (!parentDir) {
        return res.status(404).json({ error: 'Directory Not found!' })
    }

    // making the file entry in filesDB 
    const {insertedId} = await db.collection('files').insertOne({
        name: filename,
        extension_name: fileExtension,
        parentDirId,
        userID: user._id,
    })

    const newFilename = `${insertedId.toString()}${fileExtension}`
    const writable = createWriteStream(`${STORAGE_DIR_PATH}/${newFilename}`);

    writable.on('error', (err) => {
        console.log('Writable error:', err.message);
    });

    req.pipe(writable);

    writable.on('finish', async () => {
        try {
            return res.status(201).json({ message: 'File uploaded successfully!' });
        } catch (err) {
            next(err)
        }
    });

    req.on('error', async (err) => {
        console.log('Connection Lost with the client')
        await db.collection('files').deleteOne({_id: insertedId});
        await rm(`${STORAGE_DIR_PATH}/${newFilename}`);
        return res.status(400).json({ message: 'Could not Upload file!' });
    })
})

// Read Feature
filesRouter.get('/:id', async (req, res, next) => {
    const db = req.db;
    const filesCollection = db.collection('files');
    const id = req.params.id;
    const user = req.user;
    const filedata = await filesCollection.findOne({_id: new ObjectId(id), userID: new ObjectId(user._id)});
    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    const filePath = `${STORAGE_DIR_PATH}/${filedata._id}${filedata.extension_name}`
    if (req.query.action === 'download') {
        res.download(filePath, filedata.name)
    }
    try {
        return res.sendFile(filePath, (err) => {
            if (err && !res.headersSent) {
                return res.status(err.statusCode || 500).json({ error: err.message })
            }
        });
    } catch (error) {
        next(err)
    }
})

// Update Feature
// send a query - url?newName='value'
filesRouter.patch('/:id', async (req, res, next) => {
    // we are sending fileid in req.params and new filename in req.body;
    const user = req.user;
    const db = req.db;
    const filesCollection = db.collection('files');
    const id = req.params.id;
    const filedata = await filesCollection.findOne({_id: new ObjectId(id), userID: new ObjectId(user._id)});
    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    const oldFileName = `${id}${filedata.extension_name}`
    console.log('oldfile name:', oldFileName)
    const newFileExtension_name = path.extname(req.body.newFilename);
    console.log('newFileExtension_name: ', newFileExtension_name)
    if (!newFileExtension_name) {
        return res.status(400).json({ error: 'Invalid file extension' })
    }
    const newFileName = `${id}${newFileExtension_name}`
    try {
        await filesCollection.updateOne({_id: new ObjectId(id)}, {$set: {name: req.body.newFilename, extension_name: newFileExtension_name}})
        await rename(`${STORAGE_DIR_PATH}/${oldFileName}`, `${STORAGE_DIR_PATH}/${newFileName}`)
        return res.status(200).json({ message: 'File renamed successfully' });
    } catch (err) {
        next(err)
    }
})

// Delete feature
filesRouter.delete('/:id', async (req, res, next) => {
    const user = req.user;
    const db  = req.db;
    const filesCollection = db.collection('files');
    const id = req.params.id;
    const filedata = await filesCollection.findOne({_id: new ObjectId(id), userID: new ObjectId(user._id)});;
    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    try {
        await rm(`${STORAGE_DIR_PATH}/${filedata._id}${filedata.extension_name}`);
        await filesCollection.deleteOne({_id: new ObjectId(id)})

        return res.status(200).json({ message: 'File deleted successfully' })
    } catch (error) {
        next(error)
    }
})

export default filesRouter