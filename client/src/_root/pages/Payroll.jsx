import { PDFDownloadLink } from "@react-pdf/renderer";
import PayrollReport from "../../components/employee/PayrollReport";
import { useGetEmployeesQuery } from "../../query/services/employeesApi";
import Loader from "../../components/shared/Loader";
import { useState } from "react";
import Paginate from "../../components/Paginate";
import { useGetEmployeeAllowancesQuery } from "../../query/services/employeeAllowances";
import { useGetEmployeeDeductionsQuery } from "../../query/services/employeeDeductions";
import { Button } from "@material-tailwind/react";
import { ITEMS_PER_PAGE } from "../../utils/constants";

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
					{employees && (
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
									<th className="py-2 px-4 text-left">Section</th>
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
											<td className="py-2 px-4">{item.section?.name}</td>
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
