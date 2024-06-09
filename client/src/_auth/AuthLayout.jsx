import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/bise-logo.png";

const AuthLayout = () => {
	const { userInfo } = useSelector((state) => state.auth);
	const navigate = useNavigate();

	const { search } = useLocation();
	const sp = new URLSearchParams(search);
	const redirect = sp.get("redirect") || "/";

	useEffect(() => {
		if (userInfo) {
			navigate(redirect);
		}
	}, [navigate, redirect, userInfo]);

	return (
		!userInfo && (
			<div className="min-h-screen flex flex-col items-center justify-start bg-gray-100">
				<div className="mb-4 p-2">
					<img src={Logo} alt="logo" className=" w-28 h-28 object-contain" />
				</div>
				<div className="lg:w-1/4">
					<Outlet />
				</div>
			</div>
		)
	);
};

export default AuthLayout;
