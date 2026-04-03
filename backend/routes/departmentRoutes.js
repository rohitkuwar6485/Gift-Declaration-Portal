import express from "express";
import { createDepartment, getDepartments } from "../controllers/departmentController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("HR"), createDepartment);
router.get("/", protect, getDepartments);

export default router;