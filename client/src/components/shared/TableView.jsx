import PropTypes, { arrayOf } from "prop-types";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const TableView = ({ data, deleteItem, refetch, deletingFetchState }) => {
	const [deleteId, setDeleteId] = useState(null);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const { error, isLaoding, isSuccess } = deletingFetchState;

	const openModal = (id) => {
		setDeleteId(id);
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setDeleteId(null);
		setIsModalOpen(false);
	};

	useEffect(() => {
		if (!error && isSuccess && !isLaoding) {
			toast.success("Item deleted successfully");
			refetch();
		} else if (error) {
			toast.error(`Error: ${error?.data?.message}`);
		}
	}, [error, isLaoding, isSuccess, refetch]);

	const handleDelete = async () => {
		try {
			await deleteItem(deleteId);
		} catch (err) {
			console.error("Error deleting:", err);
			toast.error("Error deleting item");
		}
		setIsModalOpen(false);
	};

	return (
		<div className="overflow-x-auto m-4 shadow-md rounded-md">
			<table className="min-w-full table-auto">
				<thead>
					<tr className="bg-green-600 text-white">
						<th className="py-2 px-4 text-left">S.No</th>
						<th className="py-2 px-4 text-left">Name</th>
						<th className="py-2 px-4 text-left">Action</th>
					</tr>
				</thead>
				<tbody>
					{data.map((item, index) => (
						<tr
							key={index}
							className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
						>
							<td className="py-2 px-4">{++index}</td>
							<td className="py-2 px-4">{item.name}</td>
							<td className="py-2 px-4">
								<div className="flex items-center gap-4">
									<FaEdit className="text-green-600" />
									<button onClick={() => openModal(item._id)}>
										<FaTrashAlt className="text-red-600" />
									</button>
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<DeleteConfirmationModal
				isOpen={isModalOpen}
				onClose={closeModal}
				onDelete={handleDelete}
			/>
		</div>
	);
};

TableView.propTypes = {
	data: arrayOf(PropTypes.object).isRequired,
	deleteItem: PropTypes.func.isRequired,
	refetch: PropTypes.func.isRequired,
	deletingFetchState: PropTypes.object.isRequired,
};

export default TableView;
