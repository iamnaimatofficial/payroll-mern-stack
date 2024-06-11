import { useEffect, useState } from "react";
import { PropTypes } from "prop-types";
import toast from "react-hot-toast";
import { Dialog, DialogBody, DialogHeader } from "@material-tailwind/react";

const UpdateForm = ({ isOpen, onClose, update, task, item }) => {
	const [name, setName] = useState("");

	useEffect(() => {
		setName(item.name);
	}, [item.name]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;
		try {
			const updatedItem = { _id: item._id, name };
			await update(updatedItem);

			setName("");
			onClose();
		} catch (err) {
			console.error(`Error updating ${task}:`, err);
			toast.error(`Error updating ${task}`);
		}
	};

	return (
		<Dialog open={isOpen} onClose={onClose} className="p-2">
			<DialogHeader>
				<span className=" text-green-600">Update {task}</span>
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
					<div className="self-end">
						<button onClick={onClose} className="mr-2 btn secondary-btn">
							Cancel
						</button>
						<button type="submit" className="btn primary-btn">
							Update {task}
						</button>
					</div>
				</form>
			</DialogBody>
		</Dialog>
	);
};

UpdateForm.propTypes = {
	update: PropTypes.func.isRequired,
	task: PropTypes.string.isRequired,
	item: PropTypes.object.isRequired,
	isOpen: PropTypes.bool,
	onClose: PropTypes.func.isRequired,
};

export default UpdateForm;
