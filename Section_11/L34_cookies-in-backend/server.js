import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 4000;

app.use(cookieParser())

app.get('/', (req, res) => {
    res.set({
        // to set cookies on different origin this headers should be present in outgoing response 
        'Access-Control-Allow-Origin' : 'http://127.0.0.1:5500',
        'Access-Control-Allow-Credentials' : true,
    })

    // setting cookies from server
    // res.set({
    //     // to set cookies on different origin this headers should be present in outgoing response 
    //     'Access-Control-Allow-Origin' : 'http://127.0.0.1:5500',
    //     'Access-Control-Allow-Credentials' : true,

    //     // syntax to set a cookie
    //     'Set-Cookie': 'name=siddharth; SameSite=none; secure',

    //     // "SameSite=none; secure" this credentials are required for cross origin cookies sharing 

    //     // syntax fro setting multiple cookies 
    //     'Set-Cookie': [
    //         'username=sidd; SameSite=none; secure',
    //         'email=sidd@gmail.com; SameSite=none; secure',
    //         'password=sidd@123; SameSite=none; secure',
    //     ] 
    // })

    // setting cookies from server using a builtin util
    res.cookie('name', 'siddharth', {
        sameSite: 'none', 
        secure: true,
        maxAge: 60 * 1000 * 10,
    })

    res.cookie('email', 'siddharth@gmail.com', {
        sameSite: 'none', 
        secure: true,
        maxAge: 60 * 1000 * 10,
    })

    // accessing cookies got from client
    // console.log(req.headers.cookie);
    console.log(req.cookies);

    res.status(200).json({ message: 'Server is running' });
});


app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
