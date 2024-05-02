import Scale from "../models/scaleModel.js";
import {
	createOne,
	deleteOne,
	getAll,
	getOne,
	updateOne,
} from "./handleFactory.js";

// @desc   Create Scale
// @route  POST /Scale
// @access Private
export const createScale = createOne(Scale);

// @desc   Get all scales
// @route  GET /scales
// @access Private/Admin
export const getScales = getAll(Scale);

// @desc   Delete the scale by id
// @route  DELETE /scales/:id
// @access Private/Admin
export const deleteScale = deleteOne(Scale);

// @desc   GET the scale by id
// @route  GET /scales/:id
// @access Private/Admin
export const getScaleById = getOne(Scale);

// @desc   Update the scale by id
// @route  PUT /scales/:id
// @access Private/Admin
export const updateScale = updateOne(Scale);
