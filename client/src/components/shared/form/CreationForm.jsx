import { useState } from "react";
import { PropTypes } from "prop-types";
import toast from "react-hot-toast";
import {
	Button,
	Dialog,
	DialogBody,
	DialogFooter,
	DialogHeader,
} from "@material-tailwind/react";

const CreationForm = ({ isOpen, onClose, create, task }) => {
	const [name, setName] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		try {
			await create({ name });
			setName("");
			onClose();
		} catch (err) {
			console.error(`Error creating ${task}:`, err);
			toast.error(`Error creating ${task}`);
		}
	};

	return (
		<Dialog open={isOpen} onClose={onClose} className="p-2">
			<DialogHeader>
				<span className=" text-green-600">Create {task}</span>
			</DialogHeader>
			<DialogBody>
				<form className="flex items-center justify-center">
					<div className="bg-white flex-grow">
						<label
							className="block text-gray-700 text-sm font-bold mb-2"
							htmlFor="name"
						>
							{task}
						</label>
						<input
							className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							id="name"
							type="text"
							placeholder={`Enter the ${task.toLowerCase()} name`}
							autoFocus
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
				</form>
			</DialogBody>
			<DialogFooter>
				<Button variant="text" color="green" onClick={onClose} className="mr-2">
					<span>Cancel</span>
				</Button>
				<Button onClick={handleSubmit} variant="gradient" color="green">
					<span>Add</span>
				</Button>
			</DialogFooter>
		</Dialog>
	);
};

CreationForm.propTypes = {
	create: PropTypes.func.isRequired,
	task: PropTypes.string.isRequired,
	isOpen: PropTypes.boolean,
	onClose: PropTypes.func.isRequired,
};

export default CreationForm;
