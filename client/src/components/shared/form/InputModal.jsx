// import classNames from "classnames";
// import { PropTypes } from "prop-types";
// import { useEffect, useState } from "react";

// const InputModal = (props) => {
// 	const { taskName, name, setName, handleClose, show, submitHandler } = props;

// 	useEffect(() => {
// 		// Add event listener to close modal when clicking outside of it
// 		const handleOutsideClick = (e) => {
// 			if (!e.target.closest(".modal-content")) {
// 				handleClose();
// 			}
// 		};

// 		if (show) {
// 			document.addEventListener("mousedown", handleOutsideClick);
// 		} else {
// 			document.removeEventListener("mousedown", handleOutsideClick);
// 		}

// 		return () => {
// 			document.removeEventListener("mousedown", handleOutsideClick);
// 		};
// 	}, [show, handleClose]);

// 	return (
// 		<>

// 		</>
// 	);
// };

// InputModal.propTypes = {
// 	taskName: PropTypes.string.isRequired,
// 	name: PropTypes.string.isRequired,
// 	setName: PropTypes.func.isRequired,
// 	handleClose: PropTypes.func.isRequired,
// 	show: PropTypes.bool.isRequired,
// 	submitHandler: PropTypes.func.isRequired,
// };

// export default InputModal;
