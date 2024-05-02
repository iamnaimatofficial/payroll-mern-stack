import Deduction from "../models/deductionModel.js";
import {
	createOne,
	deleteOne,
	getAll,
	getOne,
	updateOne,
} from "./handleFactory.js";

// @desc   Create Deduction
// @route  POST /deduction
// @access Private
export const createDeduction = createOne(Deduction);

// @desc   Get all deductions
// @route  GET /deductions
// @access Private/Admin
export const getDeductions = getAll(Deduction);

// @desc   Delete the deduction by id
// @route  DELETE /deductions/:id
// @access Private/Admin
export const deleteDeduction = deleteOne(Deduction);

// @desc   GET the deduction by id
// @route  GET /deductions/:id
// @access Private/Admin
export const getDeductionById = getOne(Deduction);

// @desc   Update the Deduction by id
// @route  PUT /deductions/:id
// @access Private/Admin
export const updateDeduction = updateOne(Deduction);
