/* eslint-disable react/prop-types */
const DeductionsTable = ({ deductions }) => {
	return (
		<div className="overflow-x-auto m-4 shadow-md rounded-md">
			<table className="min-w-full table-auto">
				<thead>
					<tr className="bg-green-600 text-white">
						<th className="table-cell text-left">Wage</th>
						<th className="table-cell text-left">Amount</th>
					</tr>
				</thead>
				<tbody>
					{deductions ? (
						deductions?.map((item, index) => (
							<tr
								key={index}
								className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
							>
								<td className="table-cell">{item.deduction.name}</td>
								<td className="table-cell">{item.amount}</td>
							</tr>
						))
					) : (
						<p>Employee deductions not added yet!</p>
					)}
				</tbody>
			</table>
		</div>
	);
};

export default DeductionsTable;
