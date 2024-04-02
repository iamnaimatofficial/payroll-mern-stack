import catchAsync from "../utils/catchAsync.js";
import {
	createOne,
	deleteOne,
	getAll,
	getOne,
	updateOne,
} from "./handleFactory.js";

import EmployeePayroll from "../models/EmployeePayrollModel.js";

export const getAllEmployeePayroll = getAll(EmployeePayroll);

export const getEmployeePayroll = getOne(EmployeePayroll);

export const updateEmployeePayroll = updateOne(EmployeePayroll);

export const deleteEmployeePayroll = deleteOne(EmployeePayroll);
