import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateDesignationMutation,
	useDeleteDesignationMutation,
	useGetDesignationsQuery,
} from "../../query/services/designationApi";
import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";

const Designations = () => {
	const [deleteDesignation, deletingFetchState] =
		useDeleteDesignationMutation();

	const {
		data: designations,
		isLoading: isDesignationsLoading,
		isError: isDesignationsError,
		error: designationsError,
		refetch: refetchDesignations,
	} = useGetDesignationsQuery({});

	const [
		createDesignation,
		{
			isLoading: isCreatingDesignation,
			isSuccess: isCreateDesignationSuccess,
			isError: isCreateDesignationError,
			error: createDesignationError,
		},
	] = useCreateDesignationMutation();

	useEffect(() => {
		if (isCreateDesignationSuccess && !isCreateDesignationError) {
			toast.success("Designation created successfully.");
			// Refetch Designations data after successful creation
			refetchDesignations();
		} else if (
			isCreateDesignationError &&
			createDesignationError?.data?.message
		) {
			toast.error(
				`${createDesignationError.status}: ${createDesignationError.data.message}`
			);
		}
	}, [
		createDesignationError,
		isCreateDesignationError,
		isCreateDesignationSuccess,
		refetchDesignations,
	]);

	const [isModalOpen, setIsModalOpen] = useState(false);

	// Function to open the modal
	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	if (isCreatingDesignation || isDesignationsLoading) {
		return <Loader />;
	}

	if (isDesignationsError || designationsError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {designationsError.message}
			</div>
		);
	}

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Designations</h1>
				<Button
					variant="gradient"
					color="green"
					onClick={openModal}
					className="flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					<span>Add Designation</span>
				</Button>
			</div>

			<div>
				{designations && designations?.doc?.length > 0 ? (
					<TableView
						data={designations?.doc || []}
						refetch={refetchDesignations}
						deleteItem={deleteDesignation}
						deletingFetchState={deletingFetchState}
					/>
				) : (
					<div className="p-8">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Designations not found in database!
						</h3>
					</div>
				)}
			</div>

			<CreationForm
				create={createDesignation}
				task="Designation"
				isOpen={isModalOpen}
				onClose={closeModal}
			/>
		</>
	);
};

export default Designations;
