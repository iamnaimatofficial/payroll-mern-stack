import mongoose from "mongoose";

// Employee schema
const employeePayrollSchema = new mongoose.Schema(
	{
		employeeDetails: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeDetails",
			unique: true,
		},
		bankDetails: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeBankDetails",
			unique: true,
		},
		employeeAllowances: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeAllowance",
			unique: true,
		},
		employeeDeductions: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeDeduction",
			unique: true,
		},
	},
	{
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		timestamps: true,
	}
);

employeePayrollSchema.pre(/^find/, function (next) {
	this.populate({
		path: "employeeDetails bankDetails employeeAllownaces employeeDeductions",
		select: "+__v",
		// populate: {
		// 	path: "name",
		// },
	});
	next();
});

const EmployeePayroll = mongoose.model(
	"EmployeePayroll",
	employeePayrollSchema
);

export default EmployeePayroll;
