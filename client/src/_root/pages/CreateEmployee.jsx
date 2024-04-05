import { useState } from "react";
import InputField from "../../components/form/InputField";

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
		gender: "",
		entryDate: "",
		status: "",
		NTN: "",
		designation: "",
		scale: "",
		permanentAddress: "",
		postingCity: "",
	});

	const handleChange = (e) => {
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
			className="w-full max-w-4xl mx-auto grid grid-cols-3 gap-4"
		>
			{/* First Row */}
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
				<InputField
					label="employeeType"
					type="select"
					id="employeeType"
					name="employeeType"
					value={formData.employeeType}
					onChange={handleChange}
					required
				/>
			</div>
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
				<InputField
					label="dob"
					type="email"
					id="email"
					name="email"
					value={formData.email}
					onChange={handleChange}
					required
				/>
			</div>

			{/* Forth Row */}
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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

			{/* Fifth Row */}
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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
			<div className="col-span-3 sm:col-span-3 md:col-span-1">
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

			<div className="col-span-3">
				<button type="submit" className="btn primary-btn">
					Submit
				</button>
			</div>
		</form>
	);
};

export default CreateEmployee;
