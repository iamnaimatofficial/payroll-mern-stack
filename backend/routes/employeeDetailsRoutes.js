import express from "express";

import {
	createEmployee,
	deleteEmployees,
	getAllEmployeesData,
	getEmployeeById,
	getEmployees,
	updateEmployee,
} from "../controllers/employeeDetailsController.js";
import { admin, protect } from "../middlewares/authMddleware.js";
import {
	createBankDetails,
	getBankDetailById,
	updateBankDetails,
} from "../controllers/bankController.js";

const router = express.Router();

router
	.route("/")
	.post(protect, admin, createEmployee)
	.get(protect, getEmployees);

router.route("/all").get(protect, getAllEmployeesData);

router.route("/bank").post(protect, admin, createBankDetails);

router
	.route("/bank/:id")
	.get(protect, getBankDetailById)
	.put(protect, admin, updateBankDetails);

router
	.route("/:id")
	.delete(protect, admin, deleteEmployees)
	.get(protect, getEmployeeById)
	.put(protect, admin, updateEmployee);

export default router;
