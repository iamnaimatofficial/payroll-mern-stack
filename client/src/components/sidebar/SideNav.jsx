// src/components/Sidebar.jsx
import React, { useState } from "react";
import {
	FaHome,
	FaChartBar,
	FaUser,
	FaSignOutAlt,
	FaQuestionCircle,
	FaBars,
	FaTimes,
} from "react-icons/fa";

const SideNav = () => {
	const [isOpen, setIsOpen] = useState(false);

	const toggleSidebar = () => {
		setIsOpen(!isOpen);
	};

	return (
		<div className="flex">
			<div
				className={`fixed inset-y-0 left-0 transform ${
					isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
				} transition-transform duration-200 ease-in-out bg-white shadow-lg w-64 z-30 md:w-20`}
			>
				<div className="flex items-center justify-between p-4 md:hidden">
					<button onClick={toggleSidebar}>
						{isOpen ? (
							<FaTimes className="w-6 h-6" />
						) : (
							<FaBars className="w-6 h-6" />
						)}
					</button>
				</div>
				<div className="flex flex-col h-full overflow-y-auto">
					<div className="flex items-center justify-center py-4 border-b">
						<h1 className="text-xl font-bold md:hidden">Everbee</h1>
					</div>
					<nav className="flex-1 p-4 space-y-4">
						<NavItem Icon={FaHome} label="Dashboard" isOpen={isOpen} />
						<NavItem
							Icon={FaChartBar}
							label="Product Analytics"
							isOpen={isOpen}
						/>
						<NavItem Icon={FaUser} label="Account" isOpen={isOpen} />
						<NavItem Icon={FaQuestionCircle} label="Support" isOpen={isOpen} />
					</nav>
					<div className="p-4 border-t">
						<button className="w-full flex items-center justify-center space-x-2 text-red-600 hover:text-red-800">
							<FaSignOutAlt className="w-5 h-5" />
							{isOpen && <span>Logout</span>}
						</button>
					</div>
				</div>
			</div>
			<button
				onClick={toggleSidebar}
				className="fixed bottom-4 left-4 md:hidden"
			>
				{isOpen ? (
					<FaTimes className="w-6 h-6" />
				) : (
					<FaBars className="w-6 h-6" />
				)}
			</button>
		</div>
	);
};

// eslint-disable-next-line react/prop-types
const NavItem = ({ Icon, label, isOpen }) => (
	<div className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
		<Icon className="w-5 h-5" />
		{isOpen && <span>{label}</span>}
	</div>
);

export default SideNav;
