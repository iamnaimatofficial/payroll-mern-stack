import { Outlet } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";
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
import SideNav from "../components/sidebar/SideNav";

const sidebarItems = [
	{ link: "/", icon: FaChartBar, text: "Dashboard" },
	{ link: "/employees", icon: FaUsers, text: "Employees" },
	{ link: "/sections", icon: FaThList, text: "Sections" },
	{ link: "/designations", icon: FaIdBadge, text: "Designations" },
	{ link: "/scales", icon: FaBalanceScale, text: "Scales" },
	{ link: "/allowances", icon: FaMoneyBill, text: "Allowances" },
	{ link: "/deductions", icon: FaMoneyCheckAlt, text: "Deductions" },
	{ link: "/wages", icon: FaMoneyBillWave, text: "Wages" },
	{ link: "/payroll", icon: FaMoneyBillAlt, text: "Payroll" },
];

const RootLayout = () => {
	return (
		<div className="flex justify-center w-full gap-4 h-screen">
			<LeftSidebar sidebarItems={sidebarItems} />

			{/* <SideNav /> */}
			<div className="flex flex-col flex-1 py-6 px-6 transition-all duration-200">
				<div className="ml-[18rem]">
					<Outlet />
				</div>
			</div>
		</div>
	);
};

export default RootLayout;
