import { Outlet } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";

const RootLayout = () => {
	return (
		<div className="flex justify-center w-full gap-4 h-screen">
			<LeftSidebar />

			<div className="flex flex-col flex-1 p-10 w-4/6">
				<div className="ml-[18rem]">
					<Outlet />
				</div>
			</div>
		</div>
	);
};

export default RootLayout;
