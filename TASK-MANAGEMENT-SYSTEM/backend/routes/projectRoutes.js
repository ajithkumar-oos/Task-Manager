import express from "express";
import {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getProjects);
router.post("/", roleMiddleware("admin", "manager"), createProject);
router.put("/:id", roleMiddleware("admin", "manager"), updateProject);
router.delete("/:id", roleMiddleware("admin"), deleteProject);

export default router;