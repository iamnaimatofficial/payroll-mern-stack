import PropTypes, { arrayOf } from "prop-types";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import DeleteConfirmationModal from "../DeleteConfirmationModal";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Paginate from "../Paginate";
import { ITEMS_PER_PAGE } from "../../utils/constants";

const TableView = ({
	data,
	deleteItem,
	refetch,
	deletingFetchState,
	editHandler,
}) => {
	const [deleteId, setDeleteId] = useState(null);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const { error, isLaoding, isSuccess } = deletingFetchState;

	const [currentPage, setCurrentPage] = useState(0);

	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};

	const offset = currentPage * ITEMS_PER_PAGE;
	const currentPageData = data?.slice(offset, offset + ITEMS_PER_PAGE);
	const pageCount = Math.ceil(data?.length / ITEMS_PER_PAGE);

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
			<table className="min-w-full table-auto mb-4">
				<thead>
					<tr className="bg-green-600 text-white">
						<th className="py-2 px-4 text-left">S.No</th>
						<th className="py-2 px-4 text-left">Name</th>
						<th className="py-2 px-4 text-left">Action</th>
					</tr>
				</thead>
				<tbody>
					{currentPageData?.map((item, index) => (
						<tr
							key={index}
							className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
						>
							<td className="py-2 px-4">{++index}</td>
							<td className="py-2 px-4">{item.name}</td>
							<td className="py-2 px-4">
								<div className="flex items-center gap-4">
									<button onClick={() => editHandler(item._id)}>
										<FaEdit className="text-green-600" />
									</button>
									<button onClick={() => openModal(item._id)}>
										<FaTrashAlt className="text-red-600" />
									</button>
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<div className="mb-4">
				<Paginate pageCount={pageCount} handlePageClick={handlePageClick} />
			</div>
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
	editHandler: PropTypes.func.isRequired,
};

export default TableView;
