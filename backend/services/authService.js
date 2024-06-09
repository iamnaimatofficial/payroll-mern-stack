import jwt from "jsonwebtoken";

function generateAccessToken(userId) {
	return jwt.sign({ userId }, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_ACCESS_TIME,
	});
}

export function loginService(user) {
	const accessToken = generateAccessToken(user._id);

	return { accessToken };
}
