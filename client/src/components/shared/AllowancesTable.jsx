/* eslint-disable react/prop-types */
const AllowancesTable = ({ basicPay, allowances }) => {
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
					<tr>
						<td className="table-cell">Basic Pay</td>
						<td className="table-cell">{basicPay}</td>
					</tr>
					{allowances?.map((item, index) => (
						<tr
							key={index}
							className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
						>
							<td className="table-cell">{item.allowance.name}</td>
							<td className="table-cell">{item.amount}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default AllowancesTable;
