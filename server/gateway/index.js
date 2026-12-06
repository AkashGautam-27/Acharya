dotenv.config();
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express";
import proxy from "express-http-proxy";
import morgan from "morgan";
import cors from "cors"

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

app.use(cookieParser())
app.use(morgan("dev"))

app.use("/auth", proxy(process.env.AUTH_SERVICE_URL))
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Achaya Gateway !" })
})

app.listen(PORT, () => {
    console.log(`Gateway is running on port ${PORT}`);
})