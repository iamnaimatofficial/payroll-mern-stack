import Section from "../models/sectionModel.js";
import {
	createOne,
	deleteOne,
	getAll,
	getOne,
	updateOne,
} from "./handleFactory.js";

// @desc   Create Section
// @route  POST /section
// @access Private
export const createSection = createOne(Section);

// @desc   Get all Sections
// @route  GET /sections
// @access Private/Admin
export const getSections = getAll(Section);

// @desc   Delete the Section by id
// @route  DELETE /sections/:id
// @access Private/Admin
export const deleteSection = deleteOne(Section);

// @desc   GET the Section by id
// @route  GET /sections/:id
// @access Private/Admin
export const getSectionById = getOne(Section);

// // @desc   Update Section only Admin
// // @route  PUT /sections/:id
// // @access Private
export const updateSection = updateOne(Section);
