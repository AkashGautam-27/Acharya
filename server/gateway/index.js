dotenv.config();
import dotenv from "dotenv";
import express from "express";
import proxy from "express-http-proxy";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 8000;

app.use("/auth", proxy(process.env.AUTH_SERVICE_URL))
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Achaya Gateway !" })
})

app.listen(PORT, () => {
    console.log(`Gateway is running on port ${PORT}`);
})