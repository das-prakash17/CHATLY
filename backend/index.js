import express from "express";
import { connectDB } from "./config/db.js";

import cookieParser from "cookie-parser";
import { router } from "./routes/authRoutes.js";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { userRouter } from "./routes/userRoutes.js";
import { messageRouter } from "./routes/messageRoute.js";
import httpserver from "http";
import { socketsetup } from "./socket.io/socket.js";

const app = express();
const port = process.env.PORT || 8000;
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use("/",router)
app.use("/",userRouter)
app.use("/", messageRouter)
app.get("/", (req, res) => {
    res.send("Hello World!");
});

const http = httpserver.createServer(app);
socketsetup(http);

http.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
});
