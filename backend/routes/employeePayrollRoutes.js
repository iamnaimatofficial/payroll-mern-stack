import express from "express";

import { admin, protect } from "../middlewares/authMddleware.js";
import {
	getAllEmployeePayroll,
	getEmployeePayroll,
} from "../controllers/employeePayrollController.js";

const router = express.Router();

router.route("/").get(protect, getAllEmployeePayroll);

router
	.route("/:id")
	.get(protect, getEmployeePayroll)
	.delete(protect, admin)
	.put(protect, admin);

export default router;
