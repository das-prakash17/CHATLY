import express from "express";
import { getMessages, sendmessage } from "../controllers/messageController.js";
import { isAuth } from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";
export const messageRouter = express.Router();


messageRouter.post("/send/:receiverid",isAuth,upload.single("image"),sendmessage);
messageRouter.get("/messages/:receiverid",isAuth,getMessages);