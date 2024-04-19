import classNames from "classnames";
import { PropTypes } from "prop-types";
import { useEffect, useState } from "react";

const InputModal = (props) => {
	const { taskName, name, setName, handleClose, show, submitHandler } = props;

	const [isNameValid, setIsNameValid] = useState(true);

	useEffect(() => {
		// Add event listener to close modal when clicking outside of it
		const handleOutsideClick = (e) => {
			if (!e.target.closest(".modal-content")) {
				handleClose();
			}
		};

		if (show) {
			document.addEventListener("mousedown", handleOutsideClick);
		} else {
			document.removeEventListener("mousedown", handleOutsideClick);
		}

		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
		};
	}, [show, handleClose]);

	const handleNameChange = (e) => {
		setName(e.target.value);
		setIsNameValid(e.target.value.trim() !== ""); // Check if name is not empty
	};

	return (
		<>
			<div
				className={classNames("fixed z-10 inset-0 overflow-y-auto", {
					hidden: !show,
					block: show,
				})}
			>
				<div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
					<div className="fixed inset-0 transition-opacity" aria-hidden="true">
						<div className="absolute inset-0 bg-gray-500 opacity-75"></div>
					</div>

					<span
						className="hidden sm:inline-block sm:align-middle sm:h-screen"
						aria-hidden="true"
					>
						&#8203;
					</span>

					<div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
						<div className="modal-content">
							<form onSubmit={submitHandler}>
								<div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
									<div className="mb-4">
										<label
											className="block text-gray-700 text-sm font-bold mb-2"
											htmlFor="name"
										>
											{taskName}
										</label>
										<input
											className={classNames(
												"shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline",
												{
													"border-red-500": !isNameValid,
												}
											)}
											id="name"
											type="text"
											placeholder="enter the name"
											autoFocus
											value={name}
											onChange={handleNameChange}
											required
										/>
									</div>
								</div>
								<div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex gap-2 sm:flex-row-reverse">
									<button
										type="submit"
										className="w-full sm:w-auto btn primary-btn"
									>
										Add
									</button>
									<button
										onClick={handleClose}
										className="w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3 btn secondary-btn"
									>
										Close
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

InputModal.propTypes = {
	taskName: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	setName: PropTypes.func.isRequired,
	handleClose: PropTypes.func.isRequired,
	show: PropTypes.bool.isRequired,
	submitHandler: PropTypes.func.isRequired,
};

export default InputModal;
