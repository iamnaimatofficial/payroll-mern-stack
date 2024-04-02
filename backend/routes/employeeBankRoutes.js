import express from "express";

import { admin, protect } from "../middlewares/authMddleware.js";
import {
	createBankDetails,
	getBankDetailById,
	updateBankDetails,
} from "../controllers/bankController.js";

const router = express.Router();

router.route("/").post(protect, admin, createBankDetails);

router
	.route("/:id")
	.get(protect, getBankDetailById)
	.put(protect, admin, updateBankDetails);

export default router;
