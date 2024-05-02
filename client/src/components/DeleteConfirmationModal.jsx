import { PropTypes } from "prop-types";
import {
	Button,
	Dialog,
	DialogHeader,
	DialogBody,
	DialogFooter,
} from "@material-tailwind/react";

const DeleteConfirmationModal = ({ isOpen, onClose, onDelete }) => {
	return (
		<Dialog open={isOpen} onClose={onClose} className="p-2">
			<DialogHeader>Delete Confirmation</DialogHeader>
			<DialogBody>Are you sure you want to delete this item?</DialogBody>
			<DialogFooter>
				<Button variant="text" color="green" onClick={onClose} className="mr-2">
					<span>Cancel</span>
				</Button>
				<Button variant="gradient" color="red" onClick={onDelete}>
					<span>Delete</span>
				</Button>
			</DialogFooter>
		</Dialog>
	);
};

DeleteConfirmationModal.propTypes = {
	isOpen: PropTypes.boolean,
	onClose: PropTypes.func.isRequired,
	onDelete: PropTypes.func.isRequired,
};

export default DeleteConfirmationModal;
