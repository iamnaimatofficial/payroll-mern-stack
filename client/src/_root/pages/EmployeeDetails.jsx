import { useGetEmployeeDetailsQuery } from "../../query/services/employeesApi";
import { useGetEmployeeBankDetailsQuery } from "../../query/services/employeeBankApi";
import Loader from "../../components/shared/Loader";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Button } from "@material-tailwind/react";
import { FaArrowCircleLeft } from "react-icons/fa";

const EmployeeDetails = () => {
	const { employeeId } = useParams();

	const {
		data: employee,
		isLoading: employeeLoading,
		error: employeeError,
	} = useGetEmployeeDetailsQuery(employeeId);

	const { data: bankDetails, isLoading: bankDetailsLoading } =
		useGetEmployeeBankDetailsQuery(employeeId);

	if (employeeLoading) {
		return <Loader />;
	}

	if (employeeError) {
		toast.error("Employee details not found!");
		return null;
	}

	const isDisabled = !bankDetails;

	return (
		employee && (
			<div className="p-4 mb-4">
				<div className="mb-6 flex justify-between items-center">
					<Link
						to={`/employees`}
						className="btn back-link flex justify-center items-center gap-2"
					>
						<FaArrowCircleLeft />
						Go Back
					</Link>
					<Button
						className={`text-base btn bg-indigo-500 text-white p-8 mr-20`}
						disabled={isDisabled}
					>
						<Link to={`/employees/payslip/${employee?.doc?._id}`}>
							Generate Pay Slip
						</Link>
					</Button>
				</div>
				<div className=" max-w-5xl mx-auto bg-gray-50 shadow-md rounded-lg p-8 mb-4">
					<div className="mb-8 border-b-2 p-4">
						<h2 className="text-2xl font-bold mb-6">Employee Details</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<Detail label="Name" value={employee?.doc?.name} />
							<Detail label="Father's Name" value={employee?.doc?.fatherName} />
							<Detail label="Email" value={employee?.doc?.email} />
							<Detail
								label="Employee Type"
								value={employee?.doc?.employeeType}
							/>
							<Detail
								label="Designation"
								value={employee?.doc?.designation.name}
							/>
							<Detail label="Scale" value={employee?.doc?.scale.name} />
							<Detail label="Section" value={employee?.doc?.section.name} />
							<Detail label="Basic Pay" value={employee?.doc?.basicPay} />
							<Detail label="Phone Number" value={employee?.doc?.phoneNumber} />
							<Detail label="WhatsApp" value={employee?.doc?.whatsApp} />
							<Detail label="Date of Birth" value={employee?.doc?.dob} />
							<Detail label="CNIC" value={employee?.doc?.cnic} />
							<Detail label="Gender" value={employee?.doc?.gender} />
							<Detail label="Entry Date" value={employee?.doc?.entryDate} />
							<Detail label="Status" value={employee?.doc?.status} />
							<Detail label="NTN" value={employee?.doc?.NTN} />

							<Detail
								label="Permanent Address"
								value={employee?.doc?.permanentAddress}
							/>
							<Detail label="Posting City" value={employee?.doc?.postingCity} />
						</div>
					</div>

					{bankDetailsLoading ? (
						<Loader />
					) : bankDetails ? (
						<div>
							<h2 className="text-2xl font-bold mb-4">Bank Details</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<Detail
									label="Account Title"
									value={bankDetails?.doc?.accountTitle}
								/>
								<Detail
									label="Account Number"
									value={bankDetails?.doc?.accountNumber}
								/>
								<Detail label="Bank" value={bankDetails?.doc?.bank} />
								<Detail label="Branch" value={bankDetails?.doc?.branch} />
								<Detail
									label="Branch Code"
									value={bankDetails?.doc?.branchCode}
								/>
							</div>
						</div>
					) : (
						<div className="p-8 text-center">
							<Link to={`/employees/bank-details/${employee?.doc?._id}`}>
								<Button variant="gradient" color="green">
									Add Bank Details
								</Button>
							</Link>
						</div>
					)}
				</div>
			</div>
		)
	);
};

// eslint-disable-next-line react/prop-types
const Detail = ({ label, value }) => {
	return (
		<div>
			<p className="text-sm font-semibold text-gray-600">{label}</p>
			<p className="text-lg text-gray-900">{value}</p>
		</div>
	);
};

export default EmployeeDetails;
