import usersData from '../../data/usersDB.json' with {type: 'json'};

function checkAuth(req, res, next) {
    const { uId } = req.cookies;
    const user = usersData.find((user) => user.userID === uId)
    if (!uId || !user) {
        return res.status(401).json({ error: 'User is not logged in' })
    }
    req.user = user;
    next()
}

export default checkAuth;