import { FaEdit, FaEye, FaPlus, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
	useDeleteEmployeeMutation,
	useGetEmployeesQuery,
} from "../../query/services/employeesApi";
import { useEffect, useState } from "react";
import DeleteConfirmationModal from "../../components/DeleteConfirmationModal";
import toast from "react-hot-toast";
import Loader from "../../components/shared/Loader";
import Paginate from "../../components/Paginate";
import { ITEMS_PER_PAGE } from "../../utils/constants";

const Employees = () => {
	const {
		data: employees,
		isLoading: employeesLoading,
		error: employeesError,
		isError: isEmployeeError,
		refetch: employeesRefetch,
	} = useGetEmployeesQuery({});
	const [
		deleteEmployee,
		{
			error: deletingEmployeeError,
			isError: isDeletingEmployeeError,
			isSuccess: isDeletingEmployeeSuccess,
		},
	] = useDeleteEmployeeMutation();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [deleteId, setDeleteId] = useState(null);

	const [currentPage, setCurrentPage] = useState(0);

	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};

	const offset = currentPage * ITEMS_PER_PAGE;
	const currentPageData = employees?.doc?.slice(
		offset,
		offset + ITEMS_PER_PAGE
	);
	const pageCount = Math.ceil(employees?.doc?.length / ITEMS_PER_PAGE);

	const openModal = (id) => {
		setIsModalOpen(true);
		setDeleteId(id);
	};

	const closeModal = () => {
		setDeleteId(null);
		setIsModalOpen(false);
	};

	useEffect(() => {
		if (isDeletingEmployeeError && deletingEmployeeError) {
			toast.error(deletingEmployeeError?.data?.message);
		} else if (isDeletingEmployeeSuccess) {
			toast.success("Deleting Employee successfully");
			employeesRefetch();
		}
	}, [
		deletingEmployeeError,
		employeesRefetch,
		isDeletingEmployeeError,
		isDeletingEmployeeSuccess,
	]);

	const handleDelete = async () => {
		try {
			await deleteEmployee(deleteId);
		} catch (err) {
			console.error("Error deleting:", err);
			toast.error("Error deleting employee");
		}
		setIsModalOpen(false);
	};

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Employees</h1>
				<Link
					to="/create-employee"
					className="btn primary-btn flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					Add Employee
				</Link>
			</div>
			{employeesLoading ? (
				<Loader />
			) : employeesError && isEmployeeError ? (
				<>
					<p>{employeesError?.data?.message}</p>
				</>
			) : employees && employees?.doc && currentPageData?.length ? (
				<div className="overflow-x-auto m-4 shadow-md rounded-md">
					<table className="min-w-full table-auto mb-4 border-b-2">
						<thead>
							<tr className="bg-green-600 text-white">
								<th className="py-2 px-4 text-left">S.No</th>
								<th className="py-2 px-4 text-left">Name</th>
								<th className="py-2 px-4 text-left">Father Name</th>
								<th className="py-2 px-4 text-left">Basic</th>
								<th className="py-2 px-4 text-left">Scale</th>
								<th className="py-2 px-4 text-left">Section</th>
								<th className="py-2 px-4 text-left">Designation</th>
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
									<td className="py-2 px-4">{item.fatherName}</td>
									<td className="py-2 px-4">{item.basicPay}</td>
									<td className="py-2 px-4">{item.scale?.name}</td>
									<td className="py-2 px-4">{item.section?.name}</td>
									<td className="py-2 px-4">{item.designation?.name}</td>
									<td className="py-2 px-4">
										<div className="flex items-center gap-4">
											<Link to={`/employees/${item._id}`}>
												<FaEye />
											</Link>
											<Link to={`/employees/${item._id}/edit`}>
												<FaEdit className="text-green-600" />
											</Link>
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
				</div>
			) : (
				<div className="p-8 w-full">
					<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
						Employees not found in database!
					</h3>
				</div>
			)}

			<DeleteConfirmationModal
				isOpen={isModalOpen}
				onClose={closeModal}
				onDelete={handleDelete}
			/>
		</>
	);
};

export default Employees;
