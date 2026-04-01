import express from "express";
import { login, logout, signup } from "../controllers/authController.js";
export const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);