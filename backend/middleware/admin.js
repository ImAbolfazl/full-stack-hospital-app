import {getUserByID} from "../src/db.js"

async function adminMiddleware(req, res, next) {
    const token = req.headers.token

    const user = await getUserByID(req.userId)

    if(!user.isAdmin){
        return res.status(403).json("access denied")
    }

    next()
}

export default adminMiddleware