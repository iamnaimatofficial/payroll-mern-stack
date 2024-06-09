import asyncHandler from "express-async-handler";
import EmployeeAllowance from "../models/employeeAllowanceModel.js";
import { getAll, getOneByEmployee } from "./handleFactory.js";
import catchAsync from "../utils/catchAsync.js";

// @desc    Fetch all employee allowances
// @route   GET /api/employee-allowances
// @access  Public
const getEmployeesAllowances = getAll(EmployeeAllowance, {
	path: "allowances.allowance",
});

// @desc    Fetch single employee allowance by ID
// @route   GET /api/employee-allowances/:id
// @access  Public
const getEmployeeAllowanceById = getOneByEmployee(EmployeeAllowance, {
	path: "allowances.allowance",
});

// @desc    Create a new employee allowance
// @route   POST /api/employee-allowances
// @access  Private/Admin
const createEmployeeAllowance = catchAsync(async (req, res) => {
	const { employeeId, allowances } = req.body;

	let employeeAllowance = await EmployeeAllowance.findOne({ employeeId });

	if (employeeAllowance) {
		// Update existing allowances or add new allowances
		allowances.forEach(({ allowance, amount }) => {
			const existingAllowance = employeeAllowance.allowances.find((a) =>
				a.allowance.equals(allowance)
			);

			if (existingAllowance) {
				// If the allowance exists, update the amount
				existingAllowance.amount = amount;
			} else {
				// If the allowance does not exist, add a new allowance to the array
				employeeAllowance.allowances.push({ allowance, amount });
			}
		});

		// Save the updated employee allowance
		const updatedEmployeeAllowance = await employeeAllowance.save();

		res.status(201).json(updatedEmployeeAllowance);
	} else {
		// Create a new employee allowance if it doesn't exist
		employeeAllowance = new EmployeeAllowance({
			employeeId,
			allowances,
		});

		// Save the new employee allowance
		const newEmployeeAllowance = await employeeAllowance.save();
		res.status(201).json(newEmployeeAllowance);
	}
});

// @desc    Update an existing employee allowance
// @route   PUT /api/employee-allowances/:id
// @access  Private/Admin
const updateEmployeeAllowance = asyncHandler(async (req, res) => {
	const { _id, employeeId, allowanceId, amount } = req.body;
	const employeeAllowances = await EmployeeAllowance.findOne({ _id });

	if (employeeAllowances) {
		const allowance = employeeAllowances.allowances.find(
			(allowanceItem) =>
				allowanceItem.allowanceId.toString() === allowanceId.toString()
		);

		if (allowance) {
			allowance.amount = amount;

			const updatedAllowance = await employeeAllowances.save();
			res.status(201).json(updatedAllowance);
		} else {
			res.status(404);
			throw new Error("Allowance not found");
		}
	} else {
		res.status(404);
		throw new Error("Employee allowance not found");
	}
});

// @desc    Delete an existing employee allowance
// @route   DELETE /api/employee-allowances/:id
// @access  Private/Admin
const deleteEmployeeAllowance = asyncHandler(async (req, res) => {
	const employeeAllowance = await EmployeeAllowance.findById(req.params.id);
	if (employeeAllowance) {
		await employeeAllowance.remove();
		res.json({ message: "Employee allowance removed" });
	} else {
		res.status(404);
		throw new Error("Employee allowance not found");
	}
});

export {
	getEmployeesAllowances,
	getEmployeeAllowanceById,
	createEmployeeAllowance,
	updateEmployeeAllowance,
	deleteEmployeeAllowance,
};
