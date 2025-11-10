import auth from "../middleware/auth.js";
import { getCurrentUser } from "../controllers/me.controller.js";
import express from "express";

const router = express.Router();

router.get("/", auth(), getCurrentUser);

export default router;
