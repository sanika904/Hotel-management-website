import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";

dotenv.config();

const port = process.env.PORT || 3030;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);

// ✅ DB connect only once
connectDb();

app.listen(port, () => {
    console.log("server start");
});
