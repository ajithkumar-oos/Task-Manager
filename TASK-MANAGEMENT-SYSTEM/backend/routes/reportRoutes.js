import express from "express";
import { getSummaryReport } from "../controllers/reportController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/summary", authMiddleware, roleMiddleware("admin", "manager"), getSummaryReport);

export default router;