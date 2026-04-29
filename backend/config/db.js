import mongoose from "mongoose";

const connectDb = async () => {
    try {
        console.log("Mongo URL =", process.env.MONGODB_URL); // 👈 ADD THIS

        await mongoose.connect(process.env.MONGODB_URL);
        console.log("DB connected");
    } catch (error) {
        console.error("DB error FULL:", error); // 👈 FULL error
    }
};

export default connectDb;
