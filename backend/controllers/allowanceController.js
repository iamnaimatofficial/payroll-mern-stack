import Allowance from "../models/allowanceModel.js";
import { createOne, deleteOne, getAll, getOne } from "./handleFactory.js";

// @desc   Create Allowance
// @route  POST /allowance
// @access Private
export const createAllowance = createOne(Allowance);

// @desc   Get all Allowances
// @route  GET /allowances
// @access Private/Admin
export const getAllowances = getAll(Allowance);

// @desc   Delete the allowance by id
// @route  DELETE /allowances/:id
// @access Private/Admin
export const deleteAllowance = deleteOne(Allowance);

// @desc   GET the allowance by id
// @route  GET /allowances/:id
// @access Private/Admin
export const getAllowanceById = getOne(Allowance);
