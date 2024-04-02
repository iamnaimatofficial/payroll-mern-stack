import express from "express";

import { admin, protect } from "../middlewares/authMddleware.js";
import {
	getEmployeesDeductions,
	getEmployeeDeductionById,
	updateEmployeeDeduction,
	createEmployeeDeduction,
} from "../controllers/employeeDeductionController.js";

const router = express.Router();

router
	.route("/")
	.post(protect, admin, createEmployeeDeduction)
	.get(protect, getEmployeesDeductions);

router
	.route("/:id")
	.get(protect, getEmployeeDeductionById)
	.put(protect, admin, updateEmployeeDeduction);
// .put(protect, updateEmployeeAllowance)
// .delete(protect, admin, deleteEmployeeAllowance);

export default router;
