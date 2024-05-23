import { useState } from "react";
import { useGetSectionsQuery } from "../../query/services/sectionApi";
import { useGetAllowancesQuery } from "../../query/services/allowancesApi";
import { useGetDeductionsQuery } from "../../query/services/deductionApi";

const Wages = () => {
	const [section, setSection] = useState("");
	const [employeeId, setEmployeeId] = useState("");
	const [showTable, setShowTable] = useState(false);

	// const { data: employees } = useGetEmployeesQuery();
	const {
		data: sections,
		isLoading: isSectionsLoading,
		isError: isSectionsError,
		error: sectionsError,
		refetch: refetchSections,
	} = useGetSectionsQuery({});
	const {
		data: allowances,
		isLoading: isAllowancesLoading,
		isError: isAllowancesError,
		error: allowancesError,
		refetch: refetchAllowances,
	} = useGetAllowancesQuery({});
	const {
		data: deductions,
		isLoading: isDeductionsLoading,
		isError: isDeductionsError,
		error: deductionsError,
		refetch: refetchDeductions,
	} = useGetDeductionsQuery({});

	const onShowHandler = () => setShowTable(true);

	return (
		// employees &&
		sections &&
		sections?.doc && (
			<div className="max-w-4xl m x-auto bg-gray-200 p-6 rounded-md shadow-md">
				<h2 className="mb-4 text-xl font-semibold">
					Add Employee Allowance & Deductions
				</h2>
				<div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<label
							htmlFor="sectionSelect"
							className="block text-sm font-medium text-gray-700"
						>
							Section
						</label>
						<div className="relative">
							<select
								id="sectionSelect"
								className="mt-1 block w-full pl-3 pr-10 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
								value={section}
								onChange={(e) => setSection(e.target.value)}
								required
							>
								<option value="">Select section</option>
								{sections?.doc?.map((d) => (
									<option key={d._id} value={d._id}>
										{d.name}
									</option>
								))}
							</select>
							{/* <FontAwesomeIcon
								icon={faCaretDown}
								className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500"
							/> */}
						</div>
					</div>
					<div>
						<label
							htmlFor="employeeSelect"
							className="block text-sm font-medium text-gray-700"
						>
							Employee
						</label>
						<div className="relative">
							<select
								id="employeeSelect"
								className="mt-1 block w-full pl-3 pr-10 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
								value={employeeId}
								onChange={(e) => setEmployeeId(e.target.value)}
								required
							>
								<option value="">Select employee</option>
								{employees &&
									employees.map((employee) => (
										<option key={employee._id} value={employee._id}>
											{employee.name}
										</option>
									))}
							</select>
							{/* <FontAwesomeIcon
								icon={faCaretDown}
								className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500"
							/> */}
						</div>
					</div>
					<div className="flex items-end">
						<button
							onClick={onShowHandler}
							className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
						>
							Show
						</button>
					</div>
				</div>

				{showTable ? (
					<div>
						<table className="min-w-full divide-y divide-gray-200 mb-4">
							<thead className="bg-gray-50">
								<tr>
									{allowances?.doc?.map((allowance) => (
										<th
											key={allowance._id}
											className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
										>
											{allowance.name}
										</th>
									))}
									{deductions?.doc?.map((deduction) => (
										<th
											key={deduction._id}
											className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
										>
											{deduction.name}
										</th>
									))}
									<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
										Approve
									</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								<tr>
									{/* Implement renderAllowanceInputs and renderDeductionInputs */}
									{/* Example: */}
									<td className="px-6 py-4 text-center">Sample Allowance</td>
									<td className="px-6 py-4 text-center">Sample Deduction</td>
									<td className="px-6 py-4 text-center">
										<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
											Add
										</button>
									</td>
								</tr>
							</tbody>
						</table>
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th
										colSpan={2}
										className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
									>
										Summary
									</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								<tr>
									<td className="px-6 py-4">
										<strong>Basic Salary</strong>
									</td>
									<td className="px-6 py-4 text-right">
										<strong>{/* Basic Salary Value */}</strong>
									</td>
								</tr>
								<tr>
									<td className="px-6 py-4">
										<strong>Total Allowances</strong>
									</td>
									<td className="px-6 py-4 text-right">
										<strong>{/* Total Allowances Value */}</strong>
									</td>
								</tr>
								<tr>
									<td className="px-6 py-4">
										<strong>Total Deductions</strong>
									</td>
									<td className="px-6 py-4 text-right">
										<strong>{/* Total Deductions Value */}</strong>
									</td>
								</tr>
								<tr>
									<td className="px-6 py-4">
										<strong>Net Salary</strong>
									</td>
									<td className="px-6 py-4 text-right">
										<strong>{/* Net Salary Value */}</strong>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				) : (
					<p>Select section and employee</p>
				)}
			</div>
		)
	);
};

export default Wages;
