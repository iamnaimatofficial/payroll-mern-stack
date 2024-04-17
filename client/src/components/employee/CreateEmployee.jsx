import { useState } from "react";
import { Textarea } from "@material-tailwind/react";
import {
	EmployeeTypeOptions,
	GenderOptions,
} from "../../../utils/selectOptions";
import InputField from "../shared/form/InputField";

const CreateEmployee = () => {
	const [formData, setFormData] = useState({
		name: "",
		fatherName: "",
		email: "",
		employeeType: "",
		personnelNumber: "",
		section: "",
		basicPay: "",
		phoneNumber: "",
		whatsApp: "",
		dob: "",
		gender: "male",
		entryDate: "",
		status: "active",
		NTN: "",
		designation: "",
		scale: "",
		permanentAddress: "",
		postingCity: "",
	});

	const handleChange = (e) => {
		console.log(e.target.value);
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log(formData);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="w-full max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-4"
		>
			{/* First Row */}
			<div className="flex-grow-1 ">
				<InputField
					label="Name"
					type="text"
					id="name"
					name="name"
					value={formData.name}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Father Name"
					type="text"
					id="fatherName"
					name="fatherName"
					value={formData.fatherName}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Email"
					type="email"
					id="email"
					name="email"
					value={formData.email}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Second Row */}

			<div className="flex-grow-1 ">
				<InputField
					label="Phone Number"
					type="text"
					id="phoneNumber"
					name="phoneNumber"
					value={formData.phoneNumber}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Section"
					type="select"
					id="section"
					name="section"
					value={formData.section}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Third Row */}
			<div className="flex-grow-1 ">
				<InputField
					label="Basic Pay"
					type="text"
					id="basicPay"
					name="basicPay"
					value={formData.basicPay}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="WhatsApp"
					type="text"
					id="whatsApp"
					name="whatsApp"
					value={formData.whatsApp}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Date of Birth"
					type="date"
					id="dob"
					name="dob"
					value={formData.dob}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Forth Row */}
			<div className="flex-grow-1 ">
				<select
					id="gender"
					name="gender"
					onChange={handleChange}
					className="input-field"
					required
				>
					<option value="" defaultValue={""}>
						-- Select the gender --
					</option>
					{GenderOptions.map((gender) => (
						<option key={gender.value} value={gender.value}>
							{gender.label}
						</option>
					))}
				</select>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Entry Date"
					type="date"
					id="entryDate"
					name="entryDate"
					value={formData.entryDate}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Status"
					type="text"
					id="status"
					name="status"
					value={formData.status}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Fifth Row */}
			<div className="flex-grow-1 ">
				<InputField
					label="NTN"
					type="number"
					id="NTN"
					name="NTN"
					value={formData.NTN}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Designation"
					type="text"
					id="designation"
					name="designation"
					value={formData.designation}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="scale"
					type="text"
					id="scale"
					name="scale"
					value={formData.scale}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Sixth Row */}
			<div className="flex-grow-1 ">
				<Textarea
					label="Permanent Address"
					type="textarea"
					id="permanentAddress"
					name="permanentAddress"
					value={formData.permanentAddress}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="flex-grow-1 ">
				<InputField
					label="Posting City"
					type="text"
					id="postingCity"
					name="postingCity"
					value={formData.postingCity}
					onChange={handleChange}
					required
					color="blue"
				/>
			</div>
			<div className="flex-grow-1 ">
				<select
					id="employeeType"
					name="employeeType"
					onChange={handleChange}
					className="input-field"
				>
					<option value="" disabled defaultValue={""}>
						Select the employee type
					</option>
					{EmployeeTypeOptions.map((employeeType) => (
						<option key={employeeType.value} value={employeeType.value}>
							{employeeType.label}
						</option>
					))}
				</select>
			</div>

			<div className="col-span-3">
				<button type="submit" className="btn primary-btn">
					Submit
				</button>
			</div>
		</form>
	);
};

export default CreateEmployee;
