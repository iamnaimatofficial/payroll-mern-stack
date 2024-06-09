import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useGetSectionsQuery } from "../../../query/services/sectionApi";
import { useGetEmployeesQuery } from "../../../query/services/employeesApi";
import Loader from "./../Loader";
import toast from "react-hot-toast";

const EmployeeWagesForm = ({
	title,
	action,
	wageInputs,
	onSubmitHandler,
	setEmployeeId,
	employeeId,
	createLoading,
}) => {
	const [section, setSection] = useState("");
	const [filteredEmployees, setFilteredEmployees] = useState([]);
	const {
		data: sections,
		isLoading: isSectionsLoading,
		isError: isSectionsError,
	} = useGetSectionsQuery({});

	const {
		data: employees,
		isLoading: employeesLoading,
		error: employeesError,
	} = useGetEmployeesQuery({});

	useEffect(() => {
		if (section) {
			setFilteredEmployees(
				employees?.doc?.filter((employee) => employee.section._id === section)
			);
		}
	}, [section, employees]);

	if (isSectionsLoading) {
		return <Loader />;
	}

	if (isSectionsError) {
		console.log(isSectionsError);
		// toast.error(isSectionsError.data.message);
	}

	if (employeesError) {
		toast.error("Employee fetching Error!");
		return null;
	}

	return (
		<div className="container mx-auto p-4 mb-12">
			<h1 className="text-4xl text-green-600 font-bold mb-4 border-b-2 p-4">
				{title}
			</h1>
			<div className="mb-8 p-12 bg-green-100 flex justify-center item-center gap-6 rounded-md ">
				<div className="mb-4 w-1/2">
					<label
						htmlFor="section"
						className="block text-sm font-medium text-gray-800"
					>
						Section
					</label>
					<select
						id="section"
						value={section}
						onChange={(e) => setSection(e.target.value)}
						className="mt-1 block w-full p-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
					>
						<option value="" className="text-base">
							--Select section--
						</option>
						{sections?.doc?.map((section) => (
							<option
								key={section._id}
								value={section._id}
								className="text-base"
							>
								{section.name}
							</option>
						))}
					</select>
				</div>
				<div className="mb-4 w-full ">
					<label
						htmlFor="employee"
						className="block text-sm font-medium text-gray-800"
					>
						Employee
					</label>
					{employeesLoading ? (
						<Loader />
					) : (
						<select
							id="employee"
							onChange={(e) => setEmployeeId(e.target.value)}
							className="mt-1 block w-full p-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
						>
							<option value="" className="text-base">
								--Select employee--
							</option>
							{filteredEmployees?.map((employee) => (
								<option
									key={employee._id}
									value={employee._id}
									className="text-base"
								>
									{employee.name}
								</option>
							))}
						</select>
					)}
				</div>
			</div>

			{employeeId && (
				<form onSubmit={onSubmitHandler} className="">
					<div className="grid grid-cols-3 justify-start items-center gap-4 mb-4 bg-blue-gray-50 p-8 rounded">
						{wageInputs}
					</div>
					<button
						type="submit"
						className="btn primary-btn focus:outline-none float-right"
					>
						{createLoading ? <span>Loading...</span> : action}
					</button>
				</form>
			)}
		</div>
	);
};

EmployeeWagesForm.propTypes = {
	employeeId: PropTypes.string,
	title: PropTypes.string.isRequired,
	action: PropTypes.string.isRequired,
	wageInputs: PropTypes.node.isRequired,
	onSubmitHandler: PropTypes.func.isRequired,
	setEmployeeId: PropTypes.func.isRequired,
	createLoading: PropTypes.bool.isRequired,
};

export default EmployeeWagesForm;
