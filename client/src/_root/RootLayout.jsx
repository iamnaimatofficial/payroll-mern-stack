import { Outlet, useNavigate } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";
import { sidebarItems } from "../utils/helpers";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Meta from "../components/Meta";

const RootLayout = () => {
	const { userInfo } = useSelector((state) => state.auth);
	const navigate = useNavigate();

	const isAuth = userInfo ? true : false;

	useEffect(() => {
		if (!isAuth) {
			navigate("/auth/sign-in");
		}
	}, [isAuth, navigate]);

	return (
		isAuth && (
			<>
				<Meta
					title="Payroll Management System"
					description="Efficient and user-friendly payroll management system for small and large businesses."
					keywords="payroll management, payroll system, employee management, payroll software"
					url="https://www.bise-payroll.com/"
				/>
				<div className="flex justify-center w-full gap-4 h-screen">
					<LeftSidebar sidebarItems={sidebarItems} />

					<div className="flex flex-col flex-1 py-6 px-6 transition-all duration-200">
						<div className="ml-[18rem]">
							<Outlet />
						</div>
					</div>
				</div>
			</>
		)
	);
};

export default RootLayout;
