// import Topbar from "@/components/shared/Topbar";
import { Outlet } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";

const RootLayout = () => {
	return (
		<div className="flex min-h-screen">
			<LeftSidebar />

			<section className="flex-1 overflow-y-auto mt-3 p-4">
				<Outlet />
			</section>
		</div>
	);
};

export default RootLayout;
