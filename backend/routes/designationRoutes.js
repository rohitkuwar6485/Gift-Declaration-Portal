import express from "express";
import { createDesignation, getDesignationsByDepartment } from "../controllers/designationController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("HR"), createDesignation);
router.get("/:departmentId", protect, getDesignationsByDepartment);

export default router;