import mongoose from "mongoose";

// Employee Basic Details schema
const employeeDetailsSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		fatherName: { type: String, required: true },
		employeeType: { type: String, required: true },
		personnelNumber: { type: Number, required: true, unique: true },
		section: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Section",
			required: true,
		},
		basicPay: { type: Number, required: true, default: 0.0 },
		phoneNumber: { type: String, required: true, unique: true },
		whatsApp: { type: String },
		email: { type: String, unique: true },
		cnic: { type: String, required: true, unique: true },
		dob: { type: Date, required: true },
		gender: { type: String, required: true },
		entryDate: { type: Date, required: true },
		status: {
			type: String,
			enum: ["active", "inactive"],
			default: "active",
		},
		NTN: { type: String, unique: true },
		designation: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Designation",
			required: true,
		},
		scale: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Scale",
			required: true,
		},
		permanentAddress: { type: String, required: true },
		postingCity: { type: String },
	},
	{
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	{
		timestamps: true,
	}
);

employeeDetailsSchema.pre(/^find/, function (next) {
	this.populate({
		path: "scale designation section",
		select: "-__v -createdAt -updatedAt",
		populate: {
			path: "name",
		},
	});
	next();
});

// Virtual populate to get bank details belong to specific employee id
employeeDetailsSchema.virtual("bankDetails", {
	ref: "EmployeeBankDetails",
	foreignField: "employeeId",
	localField: "_id",
	justOne: true, // Set justOne to true to get a single document instead of an array
});

// employeeDetailsSchema.virtual("employeeAllowances", {
// 	ref: "EmployeeAllowance",
// 	foreignField: "employeeId",
// 	localField: "_id",
// 	justOne: true,
// });

// employeeDetailsSchema.virtual("employeeDeductions", {
// 	ref: "EmployeeDeduction",
// 	foreignField: "employeeId",
// 	localField: "_id",
// 	justOne: true,
// });

const EmployeeDetails = mongoose.model(
	"EmployeeDetails",
	employeeDetailsSchema
);

export default EmployeeDetails;
