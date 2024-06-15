import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";

export const protect = catchAsync(async (req, res, next) => {
	let token;

	if (
		req.headers.authorization &&
		req.headers.authorization.startsWith("Bearer")
	) {
		try {
			// get the 2nd value of token
			// 1st index: Bearer
			// 2nd index: token value
			token = req.headers.authorization.split(" ")[1];
			// verify the payload from given token and put into decoded variable
			const decoded = jwt.verify(token, process.env.JWT_SECRET);

			req.user = await User.findById(decoded.userId);
		} catch (error) {
			return next(new AppError("Not Authorized, token failed!", 404));
		}
	}

	if (!token) {
		return next(new AppError("No Authentication, no token found", 401));
	}
	next();
});

export const admin = (req, res, next) => {
	if (req.user && req.user.isAdmin) {
		next();
	} else {
		return next(new AppError("Not Authorized as an admin!", 401));
	}
};
