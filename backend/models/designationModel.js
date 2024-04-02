import mongoose from "mongoose";

// Designation schema
const designationSchema = new mongoose.Schema(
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

const Designation = mongoose.model("Designation", designationSchema);

export default Designation;
