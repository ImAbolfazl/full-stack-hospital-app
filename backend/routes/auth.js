import express from "express"
import {getUserByID, createUser, getAllUsers, getUserByUsername, getAppointmentsByUserID} from "../src/db.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import authMiddleware from "../middleware/auth.js"
import adminMiddleware from "../middleware/admin.js"

const router = express.Router()

router.post("/register", async (req, res) => {
    const {firstname, lastname, username, email, number, password} = req.body

    try{
        if(!firstname || !lastname || !username || !email  || !number || !password){return res.status(400).json("credentials should be provided")}

        const checkUser = await getUserByUsername(username)

        if(checkUser){return res.status(403).json("username is already used")}

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await createUser(firstname, lastname, username, email, number, hashedPassword)

        const token = jwt.sign({id: user.id}, process.env.SECRET_KEY, {expiresIn: "7d"})

        res.status(201).json(token)
    }catch(err){
        console.log(err);
    }
})

router.post("/login", async (req, res) => {
    const {username, password} = req.body

    try{
        const user = await getUserByUsername(username)

        if (!user){return res.status(404).json("user does not exist")}

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid){return res.status(400).json("invalid username or password")}

        const token = await jwt.sign({id: user.id}, process.env.SECRET_KEY, {expiresIn: "7d"})
        
        res.status(200).json(token)
    }catch(err){
        console.log(err);
    }
})

router.get("/check", authMiddleware, async (req, res) => {
    const user = await getUserByID(req.userId)
    const reserved = await getAppointmentsByUserID(req.userId)

    res.status(200).json({
        user: user,
        reserved: reserved
    })
})

router.get("/admin", authMiddleware, adminMiddleware, async (req, res) => {
    res.sendStatus(200)
})

export default router