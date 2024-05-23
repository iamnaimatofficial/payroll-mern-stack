import {
	Typography,
	List,
	ListItem,
	ListItemPrefix,
} from "@material-tailwind/react";
import SidebarItem from "./SidebarItem";
import Logo from "../../assets/bise-logo.png";
import { PropTypes, arrayOf } from "prop-types";
import { FaSignOutAlt } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { logout } from "../../query/slices/authSlice";
import { useNavigate } from "react-router-dom";

const LeftSidebar = ({ sidebarItems }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const logoutHandler = () => {
		dispatch(logout());
		navigate("/auth/sign-in");
	};

	return (
		<div
			className={`fixed top-0 left-0 h-screen w-[18rem] bg-gray-100 text-gray-50 transition-all duration-300 shadow-sm  overflow-y-auto`}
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
			<List className="flex flex-col justify-between">
				<div>
					{sidebarItems?.map((item, index) => (
						<SidebarItem
							key={index}
							to={item.link}
							icon={item.icon}
							text={item.text}
						/>
					))}
				</div>

				{/* Logout Button */}
				<ListItem onClick={logoutHandler}>
					<ListItemPrefix>
						<FaSignOutAlt className="h-5 w-5" />
					</ListItemPrefix>
					Logout
				</ListItem>
			</List>
		</div>
	);
};

LeftSidebar.propTypes = {
	sidebarItems: arrayOf(PropTypes.object).isRequired,
};

export default LeftSidebar;
