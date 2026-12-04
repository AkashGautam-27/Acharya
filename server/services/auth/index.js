dotenv.config();
import dotenv from "dotenv"
import express from "express";
import connectDB from "./config/db.js";


const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Achaya Auth !" })
})

app.listen(PORT, () => {
    console.log(`Auth Service is running on port ${PORT}`);
    connectDB();
})