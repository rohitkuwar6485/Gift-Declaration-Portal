import express from "express";
import { createUser, getCurrentUser, getUsers } from "../controllers/userController.js";
import { login, logout } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("HR"), createUser);
router.post("/login", login);  //login
router.post("/logout", logout);  //logout

router.get("/", protect, authorizeRoles("HR","HOD", "Compliance Officer"), getUsers);
router.get("/me", protect, getCurrentUser);


export default router;