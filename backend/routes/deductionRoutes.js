import express from "express";
import {
	createDeduction,
	deleteDeduction,
	getDeductionById,
	getDeductions,
	updateDeduction,
} from "../controllers/deductionController.js";
import { admin, protect } from "../middlewares/authMddleware.js";

const router = express.Router();

router.route("/").post(createDeduction).get(getDeductions);

router
	.route("/:id")
	.delete(protect, admin, deleteDeduction)
	.get(protect, getDeductionById).put(updateDeduction)

export default router;
