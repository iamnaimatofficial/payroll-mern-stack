import toast from "react-hot-toast";

const Deductions = () => {
	const notify = () => toast.success("Hurry!! 😍 you are successful.");
	return (
		<div>
			Deductions
			<button onClick={notify} className="btn primary-btn">
				toast
			</button>
		</div>
	);
};

export default Deductions;
