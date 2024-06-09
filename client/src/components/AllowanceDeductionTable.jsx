/* eslint-disable react/prop-types */

import { useGetEmployeeAllowanceDetailsQuery } from "../query/services/employeeAllowances";
import { useGetEmployeeDeductionDetailsQuery } from "../query/services/employeeDeductions";

const AllowanceDeductionTable = ({
	allowances,
	deductions,
	onAllowanceChange,
	onDeductionChange,
	employeeId,
	onAddHandler,
}) => {
	console.log(employeeId);
	const { data: employeeAllowances } =
		useGetEmployeeAllowanceDetailsQuery(employeeId);
	const { data: employeeDeductions } =
		useGetEmployeeDeductionDetailsQuery(employeeId);

	console.log(employeeAllowances);

	const renderAllowanceInputs = () => {
		return allowances?.map((allowance) => {
			const allowanceId = allowance._id;
			const allowanceName = allowance.name;

			const employeeAllowance = employeeAllowances?.doc?.map(
				(employeeAllowance) => {
					const allowance = employeeAllowance?.allowances?.find(
						(item) => item.allowance._id === allowanceId
					);

					return allowance;
				}
			);

			const allowanceAmount = employeeAllowance[0]?.amount ?? 0;

			return (
				<td
					key={`${employeeAllowance?._id}-${allowance._id}`}
					className="text-center"
				>
					<input
						type="number"
						defaultValue={allowanceAmount}
						name={allowanceName}
						placeholder="0"
						onChange={(e) => onAllowanceChange(allowanceId, e.target.value)}
						style={{ width: "70px" }}
					/>
				</td>
			);
		});
	};

	const renderDeductionInputs = () => {
		return deductions?.map((deduction) => {
			const deductionId = deduction._id;
			const deductionName = deduction.name;

			const employeeDeduction = employeeDeductions?.doc?.map(
				(employeeDeduction) => {
					const deduction = employeeDeduction?.deductions?.find(
						(item) => item.deduction._id === deductionId
					);

					return deduction;
				}
			);

			console.log(employeeDeduction);

			const deductionAmount = employeeDeduction[0]?.amount ?? 0;

			return (
				<td key={`${deductionId}-120`} className="text-center">
					<input
						type="number"
						defaultValue={deductionAmount}
						name={deductionName}
						placeholder="0"
						onChange={(e) => onDeductionChange(deductionId, e.target.value)}
						style={{ width: "70px" }}
					/>
				</td>
			);
		});
	};
	return (
		<table className="min-w-full bg-white">
			<thead>
				<tr>
					{allowances.map((allowance) => (
						<th key={allowance._id} className="py-2">
							{allowance.name}
						</th>
					))}
					{deductions.map((deduction) => (
						<th key={deduction._id} className="py-2">
							{deduction.name}
						</th>
					))}
					<th className="py-2">Approve</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					{renderAllowanceInputs()}
					{renderDeductionInputs()}
					<td className="text-center">
						<button
							className="bg-blue-500 text-white py-1 px-3 rounded"
							onClick={onAddHandler}
						>
							Add
						</button>
					</td>
				</tr>
			</tbody>
		</table>
	);
};

export default AllowanceDeductionTable;
