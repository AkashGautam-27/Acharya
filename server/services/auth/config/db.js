import mongoose from "mongoose";


const connectDB = async () => {
    if (!process.env.MONGO_URI)
        throw new Error("MONGO_URL is required")
    await mongoose.connect(process.env.MONGO_URI)
    console.log("DB is connected")
}

export default connectDB