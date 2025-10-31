import { registerUser } from "../controllers/user.controller.js";
import express from "express";
import { loginUser } from "../controllers/user.controller.js";
import { logoutUser } from "../controllers/user.controller.js";
import userAuth from "../middleware/user.auth.js";

const router = express.Router();
router.post("/register", registerUser);
router.post("/login", userAuth, loginUser);
router.get("/logout", userAuth, logoutUser);

export default router;
