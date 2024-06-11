import {
	FaTachometerAlt,
	FaUserFriends,
	FaLayerGroup,
	FaIdBadge,
	FaBalanceScale,
	FaHandHoldingUsd,
	FaMinusCircle,
	FaCalculator,
	FaMoneyCheck,
	FaMoneyCheckAlt,
} from "react-icons/fa";

export const sidebarItems = [
	{ link: "/", icon: FaTachometerAlt, text: "Dashboard" },
	{ link: "/employees", icon: FaUserFriends, text: "Employees" },
	{ link: "/sections", icon: FaLayerGroup, text: "Sections" },
	{ link: "/designations", icon: FaIdBadge, text: "Designations" },
	{ link: "/scales", icon: FaBalanceScale, text: "Scales" },
	{ link: "/allowances", icon: FaHandHoldingUsd, text: "Allowances" },
	{ link: "/deductions", icon: FaMinusCircle, text: "Deductions" },
	{ link: "/payroll", icon: FaCalculator, text: "Payroll" },
	{
		link: "/employee/allowances",
		icon: FaMoneyCheck,
		text: "Employee Allowances",
	},
	{
		link: "/employee/deductions",
		icon: FaMoneyCheckAlt,
		text: "Employee Deductions",
	},
];

export const employeeSummary = (
	employee,
	_totalAllownaces,
	_totalDeductions
) => {
	let summary;
	const basicPay = employee?.basicPay || 0;
	const totalAllowances = _totalAllownaces;
	const totalDeductions = _totalDeductions;

	summary = {
		basicPay: basicPay?.toLocaleString() || 0,
		totalAllowances: totalAllowances?.toLocaleString() || 0,
		totalDeductions: totalDeductions?.toLocaleString() || 0,
		grossPay: (basicPay + totalAllowances)?.toLocaleString() || 0,
		netPay:
			(basicPay + totalAllowances - totalDeductions)?.toLocaleString() || 0,
	};

	return summary;
};

export const service = (employee) => {
	let years, months, days;
	const currentDate = new Date();

	if (employee && employee?.entryDate) {
		const totalDays = Math.floor(
			(currentDate - new Date(employee?.entryDate)) / (1000 * 60 * 60 * 24)
		);

		console.log({ totalDays });
		years = Math.floor(totalDays / 365);
		months = Math.floor((totalDays - years * 365) / 30);
		days = Math.floor((totalDays - years * 365) % 30);
	}

	return { years, months, days };
};
