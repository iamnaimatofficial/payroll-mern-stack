import { Typography, List } from "@material-tailwind/react";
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
import Logo from "../../assets/bise-logo.png";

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
		<div
			className={`fixed top-0 left-0 h-screen w-[18rem] bg-gray-100 text-gray-50 transition-all duration-300 shadow-sm`}
		>
			<div className="mb-2 p-4 flex items-center gap-2">
				<img src={Logo} alt="logo" width={48} height={48} />
				<Typography
					variant="h5"
					color="blue-gray"
					className=" uppercase font-bold text-green-600"
				>
					Bise dik payroll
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
		</div>
	);
};

export default LeftSidebar;
