import { Outlet, Navigate } from "react-router-dom";
import Logo from "../assets/bise-logo.png";

const AuthLayout = () => {
	const isAuthenticated = false;

	return (
		<>
			{isAuthenticated ? (
				<Navigate to="/" />
			) : (
				<>
					<section className="flex flex-1 justify-center items-center flex-col py-2">
						<img
							src={Logo}
							alt="logo"
							width={100}
							height={100}
							className="mb-1"
						/>
						<Outlet />
					</section>
				</>
			)}
		</>
	);
};

export default AuthLayout;
