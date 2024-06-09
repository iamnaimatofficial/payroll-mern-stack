import mongoose from "mongoose";
import EmployeeDeduction from "./employeeDeductionModel.js";

// Deductions schema
const deductionSchema = new mongoose.Schema(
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
// deductionSchema.pre("findByIdAndDelete", async function (next) {
// 	const deductionId = this.getQuery()["_id"];

// 	console.log(deductionId);

// 	try {
// 		// Remove the deduction from Employeededuction collection
// 		await EmployeeDeduction.updateMany(
// 			{},
// 			{ $pull: { deductions: { deduction: deductionId } } }
// 		);
// 		next();
// 	} catch (err) {
// 		next(err);
// 	}
// });

const Deduction = mongoose.model("Deduction", deductionSchema);

export default Deduction;
