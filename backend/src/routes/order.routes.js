import auth from "../middleware/auth.js";
import {
  createOrder,
  getOrder,
  getOrders,
  updateOrder,
} from "../controllers/order.controller.js";
import express from "express";

const router = express.Router();

router.post("/", auth(), createOrder);
router.get("/", auth(), getOrders);
router.get("/:id", auth(), getOrder);
router.put("/:id", auth(), updateOrder);

export default router;
