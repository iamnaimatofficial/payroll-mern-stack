import User from "../models/userModel.js";
import catchAsync from "../utils/catchAsync.js";
import generateTokens from "../utils/generateTokens.js";
import { deleteOne, getAll, getOne, updateOne } from "./handleFactory.js";

// @desc   Auth User
// @route  POST /users/login
// @access Public

export const userAuth = catchAsync(async (req, res) => {
	const { email, password } = req.body;

	const user = await User.findOne({ email });

	console.log(user);
	console.log({ email, password });
	if (user && (await user.matchPassword(password))) {
		res.json({
			_id: user._id,
			name: user.name,
			email: user.email,
			isAdmin: user.isAdmin,
			token: generateTokens(user._id),
		});
	} else {
		res.status(401);
		throw new Error("The email or password are does not match!");
	}
});

// @desc   Register User
// @route  POST /users
// @access Public

export const registerUser = catchAsync(async (req, res) => {
	const { name, email, password } = req.body;

	const userExisit = await User.findOne({ email });

	if (userExisit) {
		res.status(400);
		throw new Error("This email aleardy register");
	}

	const user = await User.create({
		name,
		email,
		password,
	});

	if (user) {
		res.status(201).json({
			_id: user._id,
			name: user.name,
			email: user.email,
			isAdmin: user.isAdmin,
			token: generateTokens(user._id),
		});
	} else {
		res.status(404);
		throw new Error("user not found!");
	}
});

// @desc   Get User Profile
// @route  GET /users/profile
// @access Private

export const getUserProfile = catchAsync(async (req, res) => {
	const user = await User.findById(req.user._id);

	if (user) {
		res.json({
			_id: user._id,
			name: user.name,
			email: user.email,
			isAdmin: user.isAdmin,
		});
	} else {
		res.status(404);
		throw new Error("User not found");
	}
});

// @desc   Update User Profile
// @route  PUT /users/profile
// @access Private

export const updateUserProfile = catchAsync(async (req, res) => {
	const user = await User.findById(req.user._id);

	if (user) {
		user.name = req.body.name || user.name;
		user.email = req.body.email || user.email;

		if (req.body.password) {
			user.password = req.body.password;
		}

		const updatedUser = await user.save();

		res.json({
			_id: updatedUser._id,
			name: updatedUser.name,
			email: updatedUser.email,
			isAdmin: updatedUser.isAdmin,
			token: generateTokens(user._id),
		});
	} else {
		res.status(404);
		throw new Error("User not found");
	}
});

// @desc   Get all Users
// @route  GET /users
// @access Private/Admin
export const getUsers = getAll(User);

// @desc   Delete the user by id
// @route  DELETE /users/:id
// @access Private/Admin
export const deleteUser = deleteOne(User);

// @desc   GET the user by id
// @route  GET /users/:id
// @access Private/Admin
export const getUserById = getOne(User);

// // @desc   Update User only Admin
// // @route  PUT /users/:id
// // @access Private
export const updateUser = updateOne(User);
// export const updateUser =catchAsync(async (req, res) => {
// 	const user = await User.findById(req.params.id);

// 	if (user) {
// 		user.name = req.body.name || user.name;
// 		user.email = req.body.email || user.email;
// 		user.isAdmin = req.body.isAdmin || user.isAdmin;

// 		const updatedUser = await user.save();

// 		res.json({
// 			_id: updatedUser._id,
// 			name: updatedUser.name,
// 			email: updatedUser.email,
// 			isAdmin: updatedUser.isAdmin,
// 		});
// 	} else {
// 		res.status(404);
// 		throw new Error("User not found");
// 	}
// });
