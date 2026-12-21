import { ObjectId } from 'mongodb';

async function checkAuth(req, res, next) {
    const { uId } = req.cookies;
    if (!uId) {
        return res.status(401).json({ error: 'User is not logged in' })
    }

    const db = req.db;
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({_id: new ObjectId(uId)}); 
    if (!user) {
        return res.status(401).json({ error: 'User is not logged in' })
    }
    
    req.user = user;
    next()
}

export default checkAuth;