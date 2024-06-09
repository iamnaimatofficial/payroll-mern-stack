import express from "express";
import {
	createSection,
	deleteSection,
	getSections,
	updateSection,
} from "../controllers/sectionController.js";
import { getSectionById } from "../controllers/sectionController.js";
import { admin, protect } from "../middlewares/authMddleware.js";

const router = express.Router();

router.route("/").post(protect, admin, createSection).get(protect, getSections);

router
	.route("/:id")
	.delete(protect, admin, deleteSection)
	.get(protect, getSectionById)
	.put(protect, admin, updateSection);

export default router;
