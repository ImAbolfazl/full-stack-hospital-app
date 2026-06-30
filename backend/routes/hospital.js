import express from "express"
import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/admin.js";
import { addAppointment, deleteAppintmentByID, getAllAppointments, reserveAppointment, unreserveAppointment } from "../src/db.js";

const router = express.Router()

router.post("/add", authMiddleware, adminMiddleware, async (req, res) => {
    const {doctor, title, place, date, time} = req.body

    if(!doctor || !title || !place || !date || !title){return res.status(400).json("credentials should be provided")}

    await addAppointment(doctor, title, place, date, time)

    res.sendStatus(200)
})

router.get("/appointments", async (req, res) => {
    const appointments = await getAllAppointments()

    res.status(200).json(appointments)
})

router.put("/reserve", authMiddleware, async (req, res) => {
    await reserveAppointment(req.userId, req.body.id)

    res.sendStatus(200)
})

router.put("/unreserve", authMiddleware, async (req, res) => {
    unreserveAppointment(req.body.id, req.userId)

    res.sendStatus(200)
})

router.delete("/delete", authMiddleware, adminMiddleware, async (req, res) => {
    await deleteAppintmentByID(req.body.id)

    res.sendStatus(200)
})

export default router;