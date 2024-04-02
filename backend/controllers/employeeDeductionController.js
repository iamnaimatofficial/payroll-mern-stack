import asyncHandler from "express-async-handler";
import EmployeeDeduction from "../models/employeeDeductionModel.js";
import Deduction from "../models/deductionModel.js";
import { getAll, getOne, getOneByEmployee } from "./handleFactory.js";

// @desc    Fetch all employee deduction
// @route   GET /api/employee-deductions
// @access  Public
export const getEmployeesDeductions = getAll(EmployeeDeduction, {
	path: "deductions.deduction",
});
// export const getEmployeesDeductions = asyncHandler(async (req, res) => {
// 	const employeesDeductions = await EmployeeDeduction.find({});

// 	if (employeesDeductions) {
// 		res.status(200).json({
// 			status: "success",
// 			doc: employeesDeductions,
// 		});
// 	} else {
// 		res.status(404);
// 		throw new Error("Employees deductions not found!");
// 	}
// });

// @desc    Fetch single employee deduction by ID
// @route   GET /api/employee-deductions/:id
// @access  Public
export const getEmployeeDeductionById = getOneByEmployee(EmployeeDeduction);
// export const getEmployeeDeductionById = asyncHandler(async (req, res) => {
// 	const employeeDeduction = await EmployeeDeduction.findOne({
// 		employeeId: req.params.id,
// 	});
// 	if (employeeDeduction) {
// 		res.json({
// 			status: "success",
// 			doc: employeeDeduction,
// 		});
// 	} else {
// 		res.status(404);
// 		throw new Error("Employee deduction not found!");
// 	}
// });

// @desc    Create a new employee deduction
// @route   POST /api/employee-deductions
// @access  Private/Admin
// export const createEemployeeDeduction = asyncHandler(async (req, res) => {
// 	const { employeeId, deductionId, amount } = req.body;

// 	const employee = await EmployeeDeduction.findOne({ employeeId });

// 	if (employee) {
// 		// check if the deduction already exists in the deduction array
// 		const deductionExists = employee.deductions.some((deduction) =>
// 			deduction.deductionId.equals(deductionId)
// 		);

// 		if (deductionExists) {
// 			res.status(400);
// 			throw new Error("deduction already added to this employee");
// 		}

// 		employee.deductions.push({ deductionId, amount });

// 		employee.totalDeductions = employee.deductions.reduce(
// 			(total, deduction) => total + deduction.amount,
// 			0
// 		);

// 		const updatedEmployeeDeduction = await employee.save();
// 		res.status(200).json(updatedEmployeeDeduction);
// 	} else {
// 		try {
// 			const employeeDeduction = new EmployeeDeduction({
// 				employeeId,
// 				deductions: [{ deductionId, amount }],
// 			});

// 			const newEmployeeDeduction = await employeeDeduction.save();
// 			res.status(201).json(newEmployeeDeduction);
// 		} catch (error) {
// 			console.log(error);
// 			res.status(500).json({ message: "Server error" });
// 		}
// 	}
// });

export const createEmployeeDeduction = asyncHandler(async (req, res) => {
	const { employeeId, deductionValues } = req.body;

	try {
		let employeeDeduction = await EmployeeDeduction.findOne({ employeeId });

		if (employeeDeduction) {
			// Update existing deductions or add new deductions
			deductionValues.forEach(({ deduction, amount }) => {
				const existingDeduction = employeeDeduction.deductions.find((a) =>
					a.deduction.equals(deduction)
				);

				if (existingDeduction) {
					// If the deduction exists, update the amount
					existingDeduction.amount = amount;
				} else {
					// If the deduction does not exist, add a new deduction to the array
					employeeDeduction.deductions.push({ deduction, amount });
				}
			});

			// Update total deduction
			// employeeDeduction.totalDeductions = employeeDeduction.deductions.reduce(
			// 	(total, a) => total + a.amount,
			// 	0
			// );

			// Save the updated employee deduction
			const updatedEmployeeDeduction = await employeeDeduction.save();

			res.status(201).json(updatedEmployeeDeduction);
		} else {
			// Create a new employee deduction if it doesn't exist
			employeeDeduction = new EmployeeDeduction({
				employeeId,
				deductions: deductionValues,
			});

			// Update total deductions for the new employee deduction
			// employeeDeduction.totalDeductions = employeeDeduction.deductions.reduce(
			// 	(total, a) => total + a.amount,
			// 	0
			// );

			// Save the new employee deduction
			const newemployeeDeduction = await employeeDeduction.save();
			res.status(201).json(newemployeeDeduction);
		}
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
});

// @desc    Update an existing employee deduction
// @route   PUT /api/employee-deductions/:id
// @access  Private/Admin
export const updateEmployeeDeduction = asyncHandler(async (req, res) => {});
