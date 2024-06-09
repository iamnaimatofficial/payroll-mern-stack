import express from "express";

import {
	deleteUser,
	getUserById,
	getUserProfile,
	getUsers,
	updateUser,
	updateUserProfile,
} from "../controllers/userController.js";

import { admin, protect } from "../middlewares/authMddleware.js";
import { login, logout, signup } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", signup);
router.post("/logout", protect, logout);

router.route("/").get(protect, admin, getUsers);

router
	.route("/profile")
	.get(protect, getUserProfile)
	.put(protect, updateUserProfile);

router
	.route("/:id")
	.delete(protect, admin, deleteUser)
	.get(protect, admin, getUserById)
	.put(protect, admin, updateUser);

export default router;
