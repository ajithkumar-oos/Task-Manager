import express from "express";
import {
  addComment,
  createTask,
  deleteTask,
  getMyTaskHistory,
  getMyTasks,
  getTaskById,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../controllers/taskController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/my", getMyTasks);
router.get("/history/my", getMyTaskHistory);
router.patch("/:id/status", updateTaskStatus);
router.post("/:id/comments", addComment);
router.get("/:id", getTaskById);

router.get("/", roleMiddleware("admin", "manager"), getTasks);
router.post("/", roleMiddleware("admin", "manager"), createTask);
router.put("/:id", roleMiddleware("admin", "manager"), updateTask);
router.delete("/:id", roleMiddleware("admin"), deleteTask);

export default router;