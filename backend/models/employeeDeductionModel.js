import mongoose from "mongoose";

// Employee Deduction schema
const employeeDeductionSchema = new mongoose.Schema(
	{
		employeeId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeDetails",
			required: true,
		},
		deductions: [
			{
				deduction: {
					type: mongoose.Schema.Types.ObjectId,
					ref: "Deduction",
					required: true,
				},
				amount: {
					type: Number,
					required: true,
					default: 0.0,
				},
			},
		],
		totalDeductions: {
			type: Number,
			required: true,
			default: 0.0,
		},
	},
	{
		timestamps: true,
	}
);

employeeDeductionSchema.pre(/^find/, function (next) {
	this.populate({
		path: "deductions.deduction",
		select: "-__v -createdAt -updatedAt",
		populate: {
			path: "name",
		},
	});
	next();
});

// Calculate total deductions before saving the data
employeeDeductionSchema.pre("save", function (next) {
	this.totalDeductions = this.deductions.reduce(
		(total, deduction) => total + deduction.amount,
		0
	);
	next();
});

const EmployeeDeduction = mongoose.model(
	"EmployeeDeduction",
	employeeDeductionSchema
);

export default EmployeeDeduction;
