import { Link, useParams } from "react-router-dom";
import { useGetEmployeeDetailsQuery } from "../../query/services/employeesApi";
import Loader from "../../components/shared/Loader";
import { useGetEmployeeBankDetailsQuery } from "../../query/services/employeeBankApi";
import Logo from "../../assets/bise-logo.png";
import toast from "react-hot-toast";
import { employeeSummary, service } from "../../utils/helpers";
import { PDFDownloadLink } from "@react-pdf/renderer";
import PaySlipPDF from "../../components/employee/PaySlipPDF";
import { FaArrowCircleLeft } from "react-icons/fa";
import { useGetEmployeeAllowanceDetailsQuery } from "../../query/services/employeeAllowances";
import { useGetEmployeeDeductionDetailsQuery } from "../../query/services/employeeDeductions";
import AllowancesTable from "../../components/shared/AllowancesTable";
import DeductionsTable from "../../components/shared/DeductionsTable";
import { Button } from "@material-tailwind/react";

const EmployeePaySlip = () => {
	const { employeeId } = useParams();

	const {
		data: employee,
		isLoading: employeeLoading,
		error: employeeError,
	} = useGetEmployeeDetailsQuery(employeeId);

	const { data: bankDetails, isLoading: bankDetailsLoading } =
		useGetEmployeeBankDetailsQuery(employeeId);

	const { data: employeeAllowances, isLoading: employeeAllowancesLoading } =
		useGetEmployeeAllowanceDetailsQuery(employeeId, { skip: !employeeId });

	const { data: employeeDeductions, isLoading: employeeDeductionsLoading } =
		useGetEmployeeDeductionDetailsQuery(employeeId, { skip: !employeeId });

	const totalAllowances = employeeAllowances?.doc?.totalAllowances;
	const totalDeductions = employeeDeductions?.doc?.totalDeductions;
	const summary = employeeSummary(
		employee?.doc,
		totalAllowances,
		totalDeductions
	);
	const currentDate = new Date();

	const { years, months, days } = service(employee?.doc);

	const lengthOfService = years ? (
		<span>
			{years} Years {months > 0 && ` ${months} Months`}{" "}
			{days > 0 && `and ${days} Days`}
		</span>
	) : months ? (
		<span>
			{months} Months{days > 0 && `, ${days} Days`}
		</span>
	) : (
		<span>{days} Days</span>
	);

	if (employeeLoading) {
		return <Loader />;
	}

	const renderBankDetails = () => {
		return bankDetailsLoading ? (
			<Loader />
		) : bankDetails ? (
			<div className="px-5 py-3 text-lg">
				<h3 className="text-2xl font-bold mb-2">Bank Details</h3>
				<div className="flex justify-between items-center">
					<div className="md:w-4/12 mb-2 md:mb-0">
						<div className="info-item">
							<strong>Account Title:</strong>{" "}
							{employee?.doc?.bankDetails?.accountTitle}
						</div>
						<div className="info-item">
							<strong>Account Number:</strong>{" "}
							{employee?.doc?.bankDetails?.accountNumber}
						</div>
					</div>
					<div className="md:w-4/12">
						<div className="info-item">
							<strong>Bank:</strong> {employee?.doc?.bankDetails?.bank},{" "}
							{employee?.doc?.bankDetails?.branch}
						</div>
						<div className="info-item">
							<strong>Branch Code:</strong>{" "}
							{employee?.doc?.bankDetails?.branchCode}
						</div>
					</div>
				</div>
			</div>
		) : (
			<div className="text-center p-8">
				<Button variant="gradient" color="green" className="mx-auto">
					<Link to={`/employees/bank/${employee.doc._id}`}>
						Add bank details
					</Link>
				</Button>
			</div>
		);
	};

	const isData =
		employee?.doc && employeeAllowances?.doc && employeeDeductions?.doc;

	if (!employee?.dco && employeeAllowances?.doc && employeeDeductions?.doc) {
	}
	return (
		<div className="p-4 mb-4">
			<div className="flex justify-between items-center mb-4">
				<Link
					to={`/employees/${employee?.doc?._id}`}
					className="btn back-link flex justify-center items-center gap-2"
				>
					<FaArrowCircleLeft />
					Go Back
				</Link>
				{employeeError && toast.error(employeeError.data.message)}
				{isData ? (
					<PDFDownloadLink
						document={
							<PaySlipPDF
								employee={employee.doc}
								employeeAllowances={employeeAllowances?.doc}
								employeeDeductions={employeeDeductions?.doc}
								years={years}
								months={months}
								days={days}
								summary={summary}
							/>
						}
						fileName={`${employee.doc.name} ${currentDate.toLocaleString(
							"default",
							{
								month: "long",
							}
						)} ${currentDate.getFullYear()} - payslip.pdf`}
					>
						{({ loading }) => (
							<Button className={`text-base btn bg-blue-500 text-white p-8`}>
								{loading ? "Loading document..." : "Download Pay slip"}
							</Button>
						)}
					</PDFDownloadLink>
				) : (
					<p>Employee data not found! Please try again latter.</p>
				)}
			</div>

			<div className="rounded border p-4 bg-gray-50 shadow-sm">
				<div className="px-5 py-3 mb-4 border-b-2">
					<div className="flex justify-between items-center">
						<div className="text-center w-10/12 font-bold">
							<h2 className="text-4xl ">
								Board of Intermediate & Secondary Education
							</h2>
							<h3 className="text-2xl ">District Dera Ismail Khan</h3>
							<p className="text-lg ">
								Monthly Salary Statement (
								{currentDate.toLocaleString("default", { month: "long" })} -{" "}
								{currentDate.getFullYear()})
							</p>
						</div>
						<div className="w-2/12">
							<img
								src={Logo}
								alt="board-logo"
								className="w-36 h-36 object-contain"
							/>
						</div>
					</div>
				</div>

				<div className="px-5 py-3 mb-4">
					<div className="mb-4 text-2xl font-bold">
						Personal Information of Mr {employee?.doc?.name?.toUpperCase()}{" "}
						d/w/s of {employee?.doc?.fatherName?.toUpperCase()}
					</div>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-1 justify-between items-center mb-2 text-lg">
						<div className="info-item">
							<strong>Date of Birth:</strong>{" "}
							{employee?.doc?.dob?.substring(0, 10)}
						</div>
						<div className="info-item">
							<strong>NTN:</strong> {employee?.doc?.NTN}
						</div>
						<div className="info-item">
							<strong>Entry Date:</strong>{" "}
							{employee?.doc?.entryDate?.substring(0, 10)}
						</div>
						<div className="info-item">
							<strong>CNIC:</strong> {employee?.doc?.cnic}
						</div>
						<div className="info-item">
							<strong>Status:</strong>{" "}
							<span className=" text-green-800 bg-green-100 py-[2px]  px-3 rounded-full">
								{employee?.doc?.status}
							</span>
						</div>
					</div>
				</div>

				<div className="px-5 py-4 mb-4 text-lg border-b-2">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-1 justify-between items-center mb-4">
						<div className="info-item">
							<strong>Designation:</strong> {employee?.doc?.designation?.name}
						</div>
						<div className="info-item">
							<strong>Section:</strong> {employee?.doc?.section?.name}
						</div>
						<div className="info-item">
							<strong>Scale:</strong> {employee?.doc?.scale?.name}
						</div>
						<div className="info-item">
							<strong>Length of Service:</strong> {lengthOfService}
						</div>
						<div className="info-item">
							<strong>Posting City:</strong> {employee?.doc?.postingCity}
						</div>
						<div className="info-item">
							<strong>Gender:</strong> {employee?.doc?.gender}
						</div>

						<div className="info-item">
							<strong>Phone Number:</strong> {employee?.doc?.phoneNumber}
						</div>
						<div className="info-item">
							<strong>WhatsApp:</strong> {employee?.doc?.whatsApp}
						</div>
						<div className="info-item">
							<strong>Email:</strong>{" "}
							<a
								href={`mailto:${employee?.doc?.email}`}
								className="text-blue-500"
							>
								{employee?.doc?.email}
							</a>
						</div>
						<div className="info-item ">
							<strong>Permanent Address:</strong>{" "}
							{employee?.doc?.permanentAddress}
						</div>
					</div>
				</div>

				<div className="px-5 py-4 mb-4">
					<h3 className="text-xl font-semibold mb-2 ml-4">
						Pay and Allowances
					</h3>
					{employeeAllowancesLoading ? (
						<Loader />
					) : (
						<AllowancesTable
							basicPay={employee?.doc?.basicPay}
							allowances={employeeAllowances?.doc?.allowances}
						/>
					)}
				</div>

				<div className="px-5 py-4 mb-4 ">
					<h3 className="text-xl font-semibold mb-2 ml-4">Deductions</h3>
					{employeeDeductionsLoading ? (
						<Loader />
					) : (
						<DeductionsTable deductions={employeeDeductions?.doc?.deductions} />
					)}
				</div>

				<div className="px-5 py-6 mb-4 border-b-2">
					<h2 className="text-xl font-semibold mb-2 ml-4">Summary</h2>
					<div className="overflow-x-auto m-4 shadow-md rounded-md">
						<table className="min-w-full table-auto">
							<thead className="bg-green-600 text-white text-xs font-medium uppercase tracking-wider">
								<tr className="text-center">
									<th className="table-cell">Basic Pay</th>
									<th className="table-cell">Allowances</th>
									<th className="table-cell">Gross Pay</th>
									<th className="table-cell">Deductions</th>
									<th className="table-cell">Net Pay</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{summary && (
									<tr className="text-center">
										<td className="table-cell ">{summary.basicPay ?? 0}</td>
										<td className="table-cell ">
											{summary.totalAllowances ?? 0}
										</td>
										<td className="table-cell ">{summary.grossPay ?? 0}</td>
										<td className="table-cell ">
											-{summary.totalDeductions ?? 0}
										</td>
										<td className="table-cell ">{summary.netPay ?? 0}</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				</div>
				{renderBankDetails()}
			</div>
		</div>
	);
};

export default EmployeePaySlip;
