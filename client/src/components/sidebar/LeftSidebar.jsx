import { Card, Typography, List } from "@material-tailwind/react";
import {
	FaChartBar,
	FaUsers,
	FaThList,
	FaIdBadge,
	FaBalanceScale,
	FaMoneyBill,
	FaMoneyCheckAlt,
	FaMoneyBillWave,
	FaMoneyBillAlt,
} from "react-icons/fa";
import SidebarItem from "./SidebarItem";

const sidebarItems = [
	{ to: "/", icon: FaChartBar, text: "Dashboard" },
	{ to: "/employees", icon: FaUsers, text: "Employees" },
	{ to: "/sections", icon: FaThList, text: "Sections" },
	{ to: "/designations", icon: FaIdBadge, text: "Designations" },
	{ to: "/scales", icon: FaBalanceScale, text: "Scales" },
	{ to: "/allowances", icon: FaMoneyBill, text: "Allowances" },
	{ to: "/deductions", icon: FaMoneyCheckAlt, text: "Deductions" },
	{ to: "/wages", icon: FaMoneyBillWave, text: "Wages" },
	{ to: "/payroll", icon: FaMoneyBillAlt, text: "Payroll" },
];

const LeftSidebar = () => {
	return (
		<Card className="min-h-screen w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5">
			<div className="mb-2 p-4">
				<Typography variant="h5" color="blue-gray">
					Payroll
				</Typography>
			</div>
			<List>
				{sidebarItems.map((item, index) => (
					<SidebarItem
						key={index}
						to={item.to}
						icon={item.icon}
						text={item.text}
					/>
				))}
			</List>
		</Card>
	);
};

export default LeftSidebar;
