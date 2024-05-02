import express from "express";
import {
	createAllowance,
	deleteAllowance,
	getAllowanceById,
	getAllowances,
	updateAllowance,
} from "../controllers/allowanceController.js";
import { admin, protect } from "../middlewares/authMddleware.js";

const router = express.Router();

router.route("/").post(createAllowance).get(getAllowances);

router
	.route("/:id")
	.delete(deleteAllowance)
	.get(protect, getAllowanceById)
	.put(updateAllowance);

export default router;
