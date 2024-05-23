import { useState } from "react";
import { PropTypes } from "prop-types";
import toast from "react-hot-toast";
import {
	Button,
	Dialog,
	DialogBody,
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
				<form
					onSubmit={handleSubmit}
					className="flex flex-col gap-4 justify-center"
				>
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
					<div className=" self-end">
						<Button
							variant="text"
							color="green"
							onClick={onClose}
							className="mr-2"
						>
							<span>Cancel</span>
						</Button>
						<Button type="submit" variant="gradient" color="green">
							<span>Add</span>
						</Button>
					</div>
				</form>
			</DialogBody>
		</Dialog>
	);
};

CreationForm.propTypes = {
	create: PropTypes.func.isRequired,
	task: PropTypes.string.isRequired,
	isOpen: PropTypes.bool,
	onClose: PropTypes.func.isRequired,
};

export default CreationForm;
