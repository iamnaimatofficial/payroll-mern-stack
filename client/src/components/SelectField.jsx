/* eslint-disable react/prop-types */

const SelectField = ({ label, value, onChange, options }) => (
	<div className="mb-4">
		<label className="block text-gray-700 text-sm font-bold mb-2">
			{label}
		</label>
		<select
			className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
			value={value}
			onChange={onChange}
		>
			<option value=""> --Select {label.toLowerCase()}--</option>
			{options &&
				options.map((option) => (
					<option key={option._id} value={option._id}>
						{option.name}
					</option>
				))}
		</select>
	</div>
);

export default SelectField;
