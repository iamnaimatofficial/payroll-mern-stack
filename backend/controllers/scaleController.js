import Scale from "../models/scaleModel.js";
import catchAsync from "../utils/catchAsync.js";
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
export const createScale = catchAsync(async (req, res, next) => {
	const { name } = req.body;
	console.log(req.body);
	const newScale = `BPS-${name}`;

	const doc = await Scale.create({ name: newScale });

	res.status(201).json({
		status: "success",
		doc,
	});
});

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
