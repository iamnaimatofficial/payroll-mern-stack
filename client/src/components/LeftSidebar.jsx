import {
	Card,
	Typography,
	List,
	ListItem,
	ListItemPrefix,
} from "@material-tailwind/react";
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

const LeftSidebar = () => {
	return (
		<Card className="min-h-screen w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5">
			<div className="mb-2 p-4">
				<Typography variant="h5" color="blue-gray">
					Payroll
				</Typography>
			</div>
			<List>
				<ListItem>
					<ListItemPrefix>
						<FaChartBar className="h-5 w-5" />
					</ListItemPrefix>
					Dashboard
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaUsers className="h-5 w-5" />
					</ListItemPrefix>
					Employees
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaThList className="h-5 w-5" />
					</ListItemPrefix>
					Sections
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaIdBadge className="h-5 w-5" />
					</ListItemPrefix>
					Designations
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaBalanceScale className="h-5 w-5" />
					</ListItemPrefix>
					Scales
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaMoneyBill className="h-5 w-5" />
					</ListItemPrefix>
					Allowances
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaMoneyCheckAlt className="h-5 w-5" />
					</ListItemPrefix>
					Deductions
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaMoneyBillWave className="h-5 w-5" />
					</ListItemPrefix>
					Wages
				</ListItem>
				<ListItem>
					<ListItemPrefix>
						<FaMoneyBillAlt className="h-5 w-5" />
					</ListItemPrefix>
					Payroll
				</ListItem>
			</List>
		</Card>
	);
};

export default LeftSidebar;
