import { PDFDownloadLink } from "@react-pdf/renderer";
import PayrollReport from "../../components/employee/PayrollReport";
import { useGetEmployeesQuery } from "../../query/services/employeesApi";
import Loader from "../../components/shared/Loader";
import { useState } from "react";
import Paginate from "../../components/Paginate";
import { useGetEmployeeAllowancesQuery } from "../../query/services/employeeAllowances";
import { useGetEmployeeDeductionsQuery } from "../../query/services/employeeDeductions";
import { Button } from "@material-tailwind/react";

// const employees = [
// 	{
// 		name: "Javed Iqbal",
// 		designation: "Superintendent",
// 		bps: "17",
// 		allowances: [
// 			{ type: "Medical Allowance", amount: 10255 },
// 			{ type: "Seat Allowance", amount: 375 },
// 			{ type: "Conveyance Allowance", amount: 5000 },
// 			{ type: "House Rent Allowance", amount: 2955 },
// 			{ type: "Adhoc Relief Allowance", amount: 3220 },
// 			{ type: "Adhoc Relief Allowance", amount: 860 },
// 			{ type: "Adhoc Relief Allowance", amount: 595 },
// 			{ type: "Adhoc Relief Allowance", amount: 2930 },
// 		],
// 		deductions: [
// 			{ type: "Income Tax", amount: 790 },
// 			{ type: "P.F/G.P Fund", amount: 3579 },
// 			{ type: "H.B Advance", amount: 2500 },
// 			{ type: "Motor Cycle Advance", amount: 834 },
// 		],
// 		totalAllowances: 26190,
// 		totalDeductions: 7703,
// 		grossPay: 47787,
// 		basicPay: 34090,
// 	},
// 	{
// 		name: "Naimat Ullah",
// 		designation: "Manager",
// 		bps: "18",
// 		allowances: [
// 			{ type: "Medical Allowance", amount: 11000 },
// 			{ type: "Seat Allowance", amount: 500 },
// 			{ type: "Conveyance Allowance", amount: 6000 },
// 			{ type: "House Rent Allowance", amount: 3500 },
// 			{ type: "Adhoc Relief Allowance", amount: 4000 },
// 			{ type: "Adhoc Relief Allowance", amount: 1000 },
// 			{ type: "Adhoc Relief Allowance", amount: 700 },
// 			{ type: "Adhoc Relief Allowance", amount: 3500 },
// 		],
// 		deductions: [
// 			{ type: "Income Tax", amount: 1000 },
// 			{ type: "P.F/G.P Fund", amount: 4000 },
// 			{ type: "H.B Advance", amount: 3000 },
// 			{ type: "Motor Cycle Advance", amount: 900 },
// 		],
// 		totalAllowances: 30000,
// 		totalDeductions: 8900,
// 		grossPay: 48100,
// 		basicPay: 86400,
// 	},
// 	{
// 		name: "Ahmed Karwan",
// 		designation: "Assistant",
// 		bps: "16",
// 		allowances: [
// 			{ type: "Medical Allowance", amount: 9000 },
// 			{ type: "Seat Allowance", amount: 300 },
// 			{ type: "Conveyance Allowance", amount: 4500 },
// 			{ type: "House Rent Allowance", amount: 2800 },
// 			{ type: "Adhoc Relief Allowance", amount: 2500 },
// 			{ type: "Adhoc Relief Allowance", amount: 750 },
// 			{ type: "Adhoc Relief Allowance", amount: 500 },
// 			{ type: "Adhoc Relief Allowance", amount: 2500 },
// 		],
// 		deductions: [
// 			{ type: "Income Tax", amount: 700 },
// 			{ type: "P.F/G.P Fund", amount: 3500 },
// 			{ type: "H.B Advance", amount: 2000 },
// 			{ type: "Motor Cycle Advance", amount: 800 },
// 		],
// 		totalAllowances: 25850,
// 		totalDeductions: 7000,
// 		grossPay: 48850,
// 		basicPay: 34080,
// 	},
// ];

const ITEMS_PER_PAGE = 10;

const Payroll = () => {
	const {
		data: employees,
		isLoading: employeesLoading,
		error: employeesError,
	} = useGetEmployeesQuery({});

	const { data: employeeAllowances, isLoading: employeeAllowancesLoading } =
		useGetEmployeeAllowancesQuery({});
	const { data: employeeDeductions, isLoading: employeeDeductionsLoading } =
		useGetEmployeeDeductionsQuery({});

	console.log(employeeAllowances);
	console.log(employeeDeductions);

	const [currentPage, setCurrentPage] = useState(0);

	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};

	const offset = currentPage * ITEMS_PER_PAGE;
	const currentPageData = employees?.doc?.slice(
		offset,
		offset + ITEMS_PER_PAGE
	);
	const pageCount = Math.ceil(employees?.doc?.length / ITEMS_PER_PAGE);

	const isEmployeeData =
		employees &&
		employees?.doc &&
		employeeAllowances &&
		employeeAllowances?.doc &&
		employeeDeductions &&
		employeeDeductions?.doc;

	if (
		employeeAllowancesLoading ||
		employeeDeductionsLoading ||
		employeesLoading
	) {
		return <Loader />;
	}

	if (employeesError) {
		return <p>{employeesError?.data?.message}</p>;
	}

	return (
		<div>
			<>
				<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
					<h1 className="text-4xl text-green-600 font-bold ">
						Employees Payroll
					</h1>
					{isEmployeeData && (
						<PDFDownloadLink
							document={
								<PayrollReport
									employees={employees?.doc}
									employeeAllowances={employeeAllowances?.doc}
									employeeDeductions={employeeDeductions?.doc}
								/>
							}
							fileName="payroll_report.pdf"
						>
							{({ loading }) => (
								<Button
									className={`text-base btn bg-indigo-500 text-white p-8`}
								>
									{loading ? "Loading document..." : "Download Payroll Report"}
								</Button>
							)}
						</PDFDownloadLink>
					)}
				</div>
				{currentPageData?.length ? (
					<div className="overflow-x-auto m-4 shadow-md rounded-md">
						<table className="min-w-full table-auto mb-4 border-b-2">
							<thead>
								<tr className="bg-green-600 text-white">
									<th className="py-2 px-4 text-left">S.No</th>
									<th className="py-2 px-4 text-left">Name</th>
									<th className="py-2 px-4 text-left">Designation</th>
									<th className="py-2 px-4 text-left">Scale</th>
									<th className="py-2 px-4 text-left">Basic</th>
									<th className="py-2 px-4 text-left">Allowances</th>
									<th className="py-2 px-4 text-left">Deductions</th>
									<th className="py-2 px-4 text-left">Gross Pay</th>
								</tr>
							</thead>
							<tbody>
								{currentPageData.map((item, index) => {
									const EmployeeAllowance = employeeAllowances?.doc?.find(
										(employeeAllowance) =>
											employeeAllowance.employeeId === item._id
									);
									const EmployeeDeduction = employeeDeductions?.doc?.find(
										(employeeDeduction) =>
											employeeDeduction.employeeId === item._id
									);

									const grossPay =
										item.basicPay +
										(EmployeeAllowance?.totalAllowances || 0) -
										(EmployeeDeduction?.totalDeductions || 0);

									return (
										<tr
											key={index}
											className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
										>
											<td className="py-2 px-4">{++index}</td>
											<td className="py-2 px-4">{item.name}</td>
											<td className="py-2 px-4">{item.designation?.name}</td>
											<td className="py-2 px-4">{item.scale?.name}</td>
											<td className="py-2 px-4">{item.basicPay}</td>
											<td className="py-2 px-4">
												{EmployeeAllowance?.totalAllowances || 0}
											</td>
											<td className="py-2 px-4">
												{EmployeeDeduction?.totalDeductions || 0}
											</td>
											<td className="py-2 px-4">{grossPay}</td>
										</tr>
									);
								})}
							</tbody>
						</table>
						<div className="mb-4">
							<Paginate
								pageCount={pageCount}
								handlePageClick={handlePageClick}
							/>
						</div>
					</div>
				) : (
					<div className="p-8 w-full">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Employees not found in database!
						</h3>
					</div>
				)}
			</>
		</div>
	);
};

export default Payroll;
