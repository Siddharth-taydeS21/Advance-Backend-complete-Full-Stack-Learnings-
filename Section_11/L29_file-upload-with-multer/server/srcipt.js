import express from 'express';
import multer from 'multer';
import path from 'path';

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {
        const id = crypto.randomUUID();
        const extensionName = path.extname(file.originalname)
        cb(null, `${id}${extensionName}`)
    }
})

const upload = multer({ storage });
app.use(express.json());

app.post('/uploads', upload.fields([{name: 'dp', maxCount: 2}, {name: 'image', maxCount: 2}]), (req, res) => {
    console.log(req.files);
    res.json(req.files);
});

app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});