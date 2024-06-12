import InputField from "./InputField";
import {
	EmployeeTypeOptions,
	GenderOptions,
} from "../../../utils/selectOptions";
import { PropTypes, arrayOf } from "prop-types";
import { FaChevronDown } from "react-icons/fa";

const EmployeeForm = (props) => {
	const {
		handleSubmit,
		handleChange,
		formData,
		sections,
		designations,
		scales,
		isCreating,
	} = props;

	console.log(formData);

	return (
		<form onSubmit={handleSubmit}>
			<div className="w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="col-span-1">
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
				<div className="col-span-1">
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

				<div className="col-span-1 ">
					<label
						htmlFor="designation"
						className="block text-sm font-medium text-gray-700"
					>
						Designation
						<span className="text-red-500 p-1">*</span>
					</label>
					<select
						id="designation"
						name="designation"
						value={formData.designation}
						onChange={handleChange}
						className="input-field"
						required
					>
						<option value="" defaultValue={formData.designation}>
							--Select designation--
						</option>
						{designations &&
							designations.map((designation) => (
								<option key={designation._id} value={designation._id}>
									{designation.name}
								</option>
							))}
					</select>
				</div>

				<div className="col-span-1">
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

				<div className="col-span-1">
					<label
						htmlFor="employeeType"
						className="block text-sm font-medium text-gray-700"
					>
						Employee Type
						<span className="text-red-500 p-1">*</span>
					</label>
					<select
						id="employeeType"
						name="employeeType"
						value={formData.employeeType}
						onChange={handleChange}
						className="input-field"
					>
						<option value="" defaultValue={""}>
							--Select employee type--
						</option>
						{EmployeeTypeOptions.map((employeeType) => (
							<option key={employeeType.value} value={employeeType.value}>
								{employeeType.label}
							</option>
						))}
					</select>
				</div>

				<div className="col-span-1 ">
					<label
						htmlFor="scale"
						className="block text-sm font-medium text-gray-700"
					>
						Scale
						<span className="text-red-500 p-1">*</span>
					</label>
					<select
						id="scale"
						name="scale"
						value={formData.scale}
						onChange={handleChange}
						className="input-field"
						required
					>
						<option value="" defaultValue={""}>
							--Select scale--
						</option>
						{scales &&
							scales.map((scale) => (
								<option key={scale._id} value={scale._id}>
									{scale.name}
								</option>
							))}
					</select>
				</div>

				<div className="col-span-1">
					<label
						htmlFor="section"
						className="block text-sm font-medium text-gray-700"
					>
						Section<span className="text-red-500 p-1">*</span>
					</label>
					<div className="relative ">
						<select
							id="section"
							name="section"
							value={formData.section}
							onChange={handleChange}
							className="input-field "
							required
						>
							<option value="" defaultValue={""}>
								--Select section--
							</option>
							{sections &&
								sections.map((section) => (
									<option
										key={section._id}
										value={section._id}
										className="cursor-pointer"
									>
										{section.name}
									</option>
								))}
						</select>
						<FaChevronDown className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600 pointer-events-none" />
					</div>
				</div>
				<div className="col-span-1">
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
				<div className="col-span-1">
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
				<div className="col-span-1">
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

				<div className="col-span-1">
					<label
						htmlFor="gender"
						className="block text-sm font-medium text-gray-700"
					>
						Gender
						<span className="text-red-500 p-1">*</span>
					</label>
					<select
						id="gender"
						name="gender"
						value={formData.gender}
						onChange={handleChange}
						className="input-field"
						required
					>
						<option value={""}>--Select gender--</option>
						{GenderOptions.map((gender) => (
							<option key={gender.value} value={gender.value}>
								{gender.label}
							</option>
						))}
					</select>
				</div>
				<div className="col-span-1">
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

				<div className="col-span-1">
					<label
						htmlFor="status"
						className="block text-sm font-medium text-gray-700"
					>
						Satus
						<span className="text-red-500 p-1">*</span>
					</label>
					<select
						id="status"
						name="status"
						value={formData.status}
						onChange={handleChange}
						className="input-field"
						required
					>
						<option value="">--Select status--</option>
						<option value="Active" defaultChecked>
							Active
						</option>
						<option value="InActive">InActive</option>
					</select>
				</div>

				<div className="col-span-1">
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
				<div className="col-span-1">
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
				<div className="col-span-1">
					<InputField
						label="CNIC"
						type="number"
						id="cnic"
						name="cnic"
						value={formData.cnic}
						onChange={handleChange}
						required
					/>
				</div>
				<div className="col-span-1">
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
				<div className="col-span-3">
					<label
						htmlFor="permanentAddress"
						className="block text-sm font-medium text-gray-700"
					>
						Permanent Address
						<span className="text-red-500 p-1">*</span>
					</label>
					<textarea
						name="permanentAddress"
						id="permanentAddress"
						className="input-field"
						value={formData.permanentAddress}
						rows={2}
						cols={3}
						onChange={handleChange}
					/>
				</div>

				<div className="col-span-3">
					<button type="submit" className="btn primary-btn w-full">
						{isCreating ? <span>Loading...</span> : <span>Save</span>}
					</button>
				</div>
			</div>
		</form>
	);
};

export default EmployeeForm;

EmployeeForm.propTypes = {
	handleSubmit: PropTypes.func.isRequred,
	handleChange: PropTypes.func.isRequred,
	formData: PropTypes.object.isRequred,
	sections: arrayOf(PropTypes.object).isRequired,
	designations: arrayOf(PropTypes.object).isRequired,
	scales: arrayOf(PropTypes.object).isRequired,
	isCreating: PropTypes.bool.isRequired,
};
