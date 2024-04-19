import { Link } from "react-router-dom";

const Employees = () => {
	return (
		<div>
			<Link to="/create-employee" className="btn primary-btn">
				+ Add Employee
			</Link>
			<Link to="/create-employee" className="btn secondary-btn">
				Cancel
			</Link>
			<button className="btn primary-btn">check</button>
		</div>
	);
};

export default Employees;
