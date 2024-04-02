import mongoose from "mongoose";

// section schema
const sectionSchema = new mongoose.Schema(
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

const Section = mongoose.model("Section", sectionSchema);

export default Section;
