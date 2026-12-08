import express from 'express';
import { createWriteStream } from 'node:fs';
import { rename } from 'node:fs/promises';
import { rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import filesData from '../../data/filesDB.json' with {type: 'json'};
import directoriesData from '../../data/directoriesDB.json' with {type: 'json'}
import { STORAGE_DIR_PATH, FILES_DB_PATH, DIRECTORIES_DB_PATH } from '../config/path.js'
import ValidateIdMiddleware from '../middlewares/validateIdMiddleware.js';

const filesRouter = express.Router();

// validation check for invalid id params
filesRouter.param('parentdirid', ValidateIdMiddleware);
filesRouter.param('id', ValidateIdMiddleware);

// Create Feature
filesRouter.post('{/:parentdirid}', async (req, res, next) => {
    // adding the file in storage dir
    const user = req.user;
    const filename = req.headers.filename;

    // if user is not authorized
    const parentDirId = req.params.parentdirid || user.rootDirID;
    if (parentDirId !== user.rootDirID) {
        return res.status(401).json({ error: 'Unauthorized file upload Action..' })
    }
    const fileExtension = path.extname(filename)
    const id = crypto.randomUUID();
    const newFilename = `${id}${fileExtension}`
    const writable = createWriteStream(`${STORAGE_DIR_PATH}/${newFilename}`);

    // making the file entry in filesDB.json
    filesData.push({ id, name: filename, extension_name: fileExtension, parentDirId })

    // making the file entry in directoriesDB.json
    directoriesData.find(dir => dir.id === parentDirId).files.push(id);

    writable.on('error', (err) => {
        console.log('Writable error:', err.message);
    });

    req.pipe(writable);

    writable.on('finish', async () => {
        try {
            await writeFile(`${FILES_DB_PATH}`, JSON.stringify(filesData))
            await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData))
            return res.status(201).json({ message: 'File uploaded successfully!' });
        } catch (err) {
            next(err)
        }
    });

    req.on('error', (err) => {
        console.log('Connection Lost with the client')
    })
})

// Read Feature
filesRouter.get('/:id', async (req, res, next) => {
    const id = req.params.id;
    const user = req.user;
    const filedata = filesData.find((file) => file.id === id);
    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    // if user is not authorized
    const fileParentDir = directoriesData.find((d) => d.id === filedata.parentDirId);
    if (fileParentDir.userID !== user.userID) {
        return res.status(401).json({ error: 'Accessing unauthorized resource' })
    }

    const filePath = `${STORAGE_DIR_PATH}/${filedata.id}${filedata.extension_name}`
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
filesRouter.patch('/:id', async (req, res) => {
    // we are sending fileid in req.params and new filename in req.body;
    const user = req.user;
    const id = req.params.id;
    const filedata = filesData.find((file) => file.id === id);

    // if user is not authorized
    const fileParentDir = directoriesData.find((d) => d.id === filedata.parentDirId);
    if (fileParentDir.userID !== user.userID) {
        return res.status(401).json({ error: 'Unauthorized file rename Action..' })
    }

    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    const oldFileName = `${id}${filedata.extension_name}`
    const newFileExtension_name = path.extname(req.body.newFilename);
    if (!newFileExtension_name) {
        return res.status(400).json({ error: 'Invalid file extension' })
    }
    filedata.name = req.body.newFilename;
    filedata.extension_name = newFileExtension_name;
    const newFileName = `${id}${filedata.extension_name}`
    try {
        await rename(`${STORAGE_DIR_PATH}/${oldFileName}`, `${STORAGE_DIR_PATH}/${newFileName}`)
        await writeFile(`${FILES_DB_PATH}`, JSON.stringify(filesData))
        return res.status(200).json({ message: 'File renamed successfully' });
    } catch (err) {
        next(err)
    }
})

// Delete feature
filesRouter.delete('/:id', async (req, res, next) => {
    const user = req.user;
    const id = req.params.id;
    const filedata = filesData.find((file) => file.id === id);
    if (!filedata) return res.status(404).json({ error: 'File or resource not found' })

    // if user is not authorized
    const fileParentDir = directoriesData.find((d) => d.id === filedata.parentDirId);
    if (fileParentDir.userID !== user.userID) {
        return res.status(401).json({ error: 'Unauthorized file delete Action..' })
    }

    const parentId = filedata.parentDirId;
    try {
        await rm(`${STORAGE_DIR_PATH}/${filedata.id}${filedata.extension_name}`);
        const newFileData = filesData.filter((file) => file.id !== id);
        await writeFile(`${FILES_DB_PATH}`, JSON.stringify(newFileData))

        const newDirData = directoriesData.find(dir => dir.id === parentId);
        newDirData.files = newDirData.files.filter(fileid => fileid !== id);
        await writeFile(`${DIRECTORIES_DB_PATH}`, JSON.stringify(directoriesData))
        return res.status(200).json({ message: 'File deleted successfully' })
    } catch (error) {
        next(err)
    }
})

export default filesRouter