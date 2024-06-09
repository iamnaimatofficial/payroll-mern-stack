import mongoose from "mongoose";
import EmployeeAllowance from "./employeeAllowanceModel.js";

// Allowance schema
const allowanceSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			unique: true,
		},
	},
	{
		timestamps: true,
	}
);

// Middleware to handle deletion
// allowanceSchema.pre("findByIdAndDelete", async function (next) {
// 	const allowanceId = this.getQuery()["_id"];

// 	console.log("Employee alowances delted: ", allowanceId);

// 	try {
// 		// Remove the allowance from EmployeeAllowance collection
// 		await EmployeeAllowance.updateMany(
// 			{},
// 			{ $pull: { allowances: { allowance: allowanceId } } }
// 		);
// 		next();
// 	} catch (err) {
// 		next(err);
// 	}
// });

const Allowance = mongoose.model("Allowance", allowanceSchema);

export default Allowance;
