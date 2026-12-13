dotenv.config();
import dotenv from "dotenv"
import express from "express";
import connectDB from "./config/db.js";


const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8002;

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Achaya chat !" })
})

app.listen(PORT, () => {
    console.log(`chat Service is running on port ${PORT}`);
    connectDB();
})