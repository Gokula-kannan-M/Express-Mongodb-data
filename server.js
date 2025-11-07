import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import profileRoute from "./routes/profileRoute.js"

const app = express()
app.set("trust proxy", 1)

dotenv.config()
const PORT = process.env.PORT

app.use(cors())
app.use(express.json())
app.use(helmet())
app.use(express.urlencoded({extended: true}))
app.use("/", profileRoute)

app.use(
    rateLimit({
        windowMs: 1 * 60 * 1000,
        max: 100,
        message: "Too many Request, try again later",
    })
)

mongoose
    .connect(process.env.MONGO_URI)
    .then(() =>{
        console.log("mongo db connected")
    })

    .catch((err) =>{
        console.log(err)
    })

    app.listen(PORT, () =>{
        console.log(`server running on http://localhost:${PORT}`)
    })