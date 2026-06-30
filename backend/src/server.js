import express from "express"
import cors from "cors"
import authRoutes from "../routes/auth.js"
import hospitalRoutes from "../routes/hospital.js"

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "token"],
    credentials: true
}));
app.use(express.json())
app.use("/auth", authRoutes)
app.use("/hospital", hospitalRoutes)

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}.`);
})