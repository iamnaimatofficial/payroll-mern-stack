import { useGetEmployeesQuery } from "../../query/services/employeesApi";
import { useGetSectionsQuery } from "../../query/services/sectionApi";
import DashboardCard from "../../components/DashboardCard";
import Loader from "./../../components/shared/Loader";
import {
	FaUser,
	FaBuilding,
	FaDollarSign,
	FaMinusCircle,
} from "react-icons/fa";
import { useGetEmployeeAllowancesQuery } from "../../query/services/employeeAllowances";
import { useGetEmployeeDeductionsQuery } from "../../query/services/employeeDeductions";

const Dashboard = () => {
	const { data: employees, isLoading: employeesLoading } =
		useGetEmployeesQuery();
	const { data: sections, isLoading: sectionsLoading } = useGetSectionsQuery();
	const { data: employeeAllowances, isLoading: employeeAllowancesLoading } =
		useGetEmployeeAllowancesQuery();
	const { data: employeeDeductions, isLoading: employeeDeductionsLoading } =
		useGetEmployeeDeductionsQuery();

	const totalSections = sections?.doc?.length;
	const totalEmployees = employees?.doc?.length;
	const totalAllowances = employeeAllowances?.doc?.reduce(
		(acc, employee) => (acc += employee.totalAllowances),
		0
	);
	const totalDeductions = employeeDeductions?.doc?.reduce(
		(acc, employee) => (acc += employee.totalDeductions),
		0
	);

	const cardsData = [
		{
			title: "Employees",
			total: totalEmployees?.toLocaleString() || 0,
			bgColor: "bg-gradient-to-r from-indigo-500 to-purple-500",
			link: "/employees",
			icon: FaUser,
		},
		{
			title: "Sections",
			total: totalSections?.toLocaleString() || 0,
			bgColor: "bg-gradient-to-r from-green-500 to-teal-500",
			link: "/sections",
			icon: FaBuilding,
		},
		{
			title: "Allowances",
			total: totalAllowances?.toLocaleString() || 0,
			bgColor: "bg-gradient-to-r from-cyan-500 to-blue-500",
			link: "/allowances",
			icon: FaDollarSign,
		},
		{
			title: "Deductions",
			total: totalDeductions?.toLocaleString() || 0,
			bgColor: "bg-gradient-to-r from-red-500 to-pink-500",
			link: "/deductions",
			icon: FaMinusCircle,
		},
	];

	if (
		employeesLoading ||
		sectionsLoading ||
		employeeAllowancesLoading ||
		employeeDeductionsLoading
	) {
		return <Loader />;
	}

	return (
		<div className="p-4">
			<h2 className="lg:text-3xl font-bold text-gray-800 mb-4 border-b-2 py-2">
				Welcome to the BISE Payroll Dashboard👋
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
				{cardsData.map((card) => (
					<DashboardCard
						key={card.title}
						title={card.title}
						total={card.total}
						bgColor={card.bgColor}
						link={card.link}
						icon={() => <card.icon size="4em" />}
					/>
				))}
			</div>
		</div>
	);
};

export default Dashboard;
