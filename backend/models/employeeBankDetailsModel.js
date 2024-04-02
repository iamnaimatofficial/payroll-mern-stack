import mongoose from "mongoose";

const employeeBankDetailsSchema = new mongoose.Schema(
	{
		employeeId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "EmployeeDetails",
			required: true,
			unique: true,
		},
		accountTitle: {
			type: String,
			required: true,
		},
		bank: {
			type: String,
			required: true,
		},
		accountNumber: {
			type: String,
			required: true,
			unique: true,
		},
		branch: {
			type: String,
			required: true,
		},
		branchCode: {
			type: String,
			required: true,
		},
	},
	{
		timestamps: true,
	}
);

const EmployeeBankDetails = mongoose.model(
	"EmployeeBankDetails",
	employeeBankDetailsSchema
);

export default EmployeeBankDetails;
