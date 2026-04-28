import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.auth.js";
import authroutes from "./routes/auth.routes.js";

dotenv.config(); // ✅ must be at top

const app = express();

app.use(express.json());

// routes
app.use("/api/auth", authroutes);

// connect DB
connectDB();

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});  