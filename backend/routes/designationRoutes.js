import express from "express";
import {
	createDesignation,
	deleteDesignation,
	getDesignationById,
	getDesignations,
	updateDesignation,
} from "../controllers/designationController.js";
import { admin, protect } from "../middlewares/authMddleware.js";

const router = express.Router();

router.route("/").post(createDesignation).get(getDesignations);

router
	.route("/:id")
	.delete(deleteDesignation)
	.get(protect, getDesignationById)
	.put(updateDesignation);

export default router;
