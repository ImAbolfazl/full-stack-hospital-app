import jwt from "jsonwebtoken"
import { getUserByID } from "../src/db.js"

function authMiddleware(req, res, next) {
    const token = req.headers.token

    if(!token){return res.status(400).json("token is not provided")}
    

    jwt.verify(token, process.env.SECRET_KEY, async (err, decoded) => {
        if(err){return res.status(400).json("token is not valid")}

        const user = await getUserByID(decoded.id)

        if(!user){return res.status(400).json("token is not valid")}

        req.userId = decoded.id
        next()
    })
}

export default authMiddleware