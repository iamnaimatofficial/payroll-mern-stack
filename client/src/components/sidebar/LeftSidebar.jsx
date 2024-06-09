import { Typography, List, Button } from "@material-tailwind/react";
import SidebarItem from "./SidebarItem";
import Logo from "../../assets/bise-logo.png";
import { PropTypes, arrayOf } from "prop-types";
import { FaSignOutAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../query/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../../query/services/usersApi";
import toast from "react-hot-toast";

const LeftSidebar = ({ sidebarItems }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const [logoutAPI, { isLoading, isSuccess }] = useLogoutMutation();

	const userInfo = useSelector((state) => state.auth.userInfo); // Get the entire Redux state
	const accessToken = userInfo?.accessToken;

	const logoutHandler = async () => {
		try {
			await logoutAPI(accessToken);

			if (!isLoading && isSuccess) {
				dispatch(logout());
				navigate("/auth/sign-in");
			}
		} catch (err) {
			console.log(err);
			toast.error(err?.data?.message);
		}
	};

	return (
		<div
			className={`fixed top-0 left-0 h-screen w-[18rem] bg-gray-100 text-gray-50 transition-all duration-300 shadow-sm  overflow-y-auto`}
		>
			<div className="mb-2 p-4 flex justify-start items-center gap-2 border-b-2">
				<img
					src={Logo}
					alt="logo"
					width={48}
					height={48}
					className="object-contain w-14 h-14"
				/>
				<Typography
					variant="h5"
					color="blue-gray"
					className=" text-gray-800 text-2xl uppercase font-bold "
				>
					Payroll
				</Typography>
			</div>
			<List className="flex flex-col justify-between w-full">
				<div className="border-b-2 mb-4 py-2">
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
				<Button
					className="mt-4 ml-4 flex justify-center items-center gap-4 w-60"
					onClick={logoutHandler}
					variant="gradient"
					color="white"
				>
					<FaSignOutAlt className="h-5 w-5" />
					Logout
				</Button>
			</List>
		</div>
	);
};

LeftSidebar.propTypes = {
	sidebarItems: arrayOf(PropTypes.object).isRequired,
};

export default LeftSidebar;
