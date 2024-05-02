import Designation from "../models/designationModel.js";
import { createOne, deleteOne, getAll, getOne, updateOne } from "./handleFactory.js";

// @desc   Create Designation
// @route  POST /Designation
// @access Private
export const createDesignation = createOne(Designation);

// @desc   Get all designations
// @route  GET /designations
// @access Private/Admin
export const getDesignations = getAll(Designation);

// @desc   Delete the designation by id
// @route  DELETE /designations/:id
// @access Private/Admin
export const deleteDesignation = deleteOne(Designation);

// @desc   GET the designation by id
// @route  GET /designations/:id
// @access Private/Admin
export const getDesignationById = getOne(Designation);

// @desc   Update the Designation by id
// @route  PUT /designations/:id
// @access Private/Admin
export const updateDesignation = updateOne(Designation);
