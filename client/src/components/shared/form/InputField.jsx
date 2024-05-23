import { PropTypes } from "prop-types";

const InputField = ({ type, label, id, name, value, onChange, required }) => {
	return (
		<div className="mb-4 w-full">
			<label htmlFor={id} className="block text-sm font-medium text-gray-700">
				{label}
				{required && <span className="text-red-500 p-1">*</span>}
			</label>
			<input
				type={type}
				id={id}
				name={name}
				value={value}
				onChange={onChange}
				required={required}
				className="input-field"
			/>
		</div>
	);
};

InputField.propTypes = {
	id: PropTypes.string.isRequired,
	type: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	value: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	onChange: PropTypes.func.isRequired,
	required: PropTypes.bool.isRequired,
};

export default InputField;
