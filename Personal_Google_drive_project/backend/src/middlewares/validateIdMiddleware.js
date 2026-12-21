export default function ValidateIdMiddleware(req, res, next, id) {
    if (id.length !== 24) {
        return res.status(400).json({error: 'Invalid resource ID'})
    }
    next();
}