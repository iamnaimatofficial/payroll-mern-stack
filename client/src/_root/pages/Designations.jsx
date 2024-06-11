import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateDesignationMutation,
	useDeleteDesignationMutation,
	useGetDesignationDetailsQuery,
	useGetDesignationsQuery,
	useUpdateDesignationMutation,
} from "../../query/services/designationApi";
import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";
import UpdateForm from "../../components/shared/form/UpdateForm.";

const Designations = () => {
	const [deleteDesignation, deletingFetchState] =
		useDeleteDesignationMutation();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [designationId, setDesignationId] = useState("");
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

	const {
		data: designation,
		isLoading: designationLoading,
		error: designationError,
	} = useGetDesignationDetailsQuery(designationId, {
		skip: !designationId,
	});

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

	const [
		updateDesignation,
		{
			isLoading: isUpdatingDesignation,
			isSuccess: isUpdateDesignationSuccess,
			isError: isUpdateDesignationError,
			error: updateDesignationError,
		},
	] = useUpdateDesignationMutation();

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

	useEffect(() => {
		if (isUpdateDesignationSuccess && !isUpdateDesignationError) {
			toast.success("Designation updated successfully");
			refetchDesignations();
		} else if (
			isUpdateDesignationError &&
			updateDesignationError?.data?.message
		) {
			toast.error(
				`${updateDesignationError.status}: ${updateDesignationError.data.message}`
			);
		}
	}, [
		isUpdateDesignationError,
		isUpdateDesignationSuccess,
		refetchDesignations,
		updateDesignationError,
	]);

	// Function to open the modal
	const openModal = () => setIsModalOpen(true);

	const closeModal = () => setIsModalOpen(false);

	const openUpdateModal = () => setIsUpdateModalOpen(true);

	const closeUpdateModal = () => {
		setIsUpdateModalOpen(false);
		setDesignationId("");
	};

	const editHandler = (id) => {
		setDesignationId(id);
		openUpdateModal();
		console.log(id);
	};

	if (isCreatingDesignation || isDesignationsLoading || isUpdatingDesignation) {
		return <Loader />;
	}

	if (isDesignationsError || designationsError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {designationsError.message}
			</div>
		);
	}

	if (designationError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {designationError.message}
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
						editHandler={editHandler}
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
			{designationLoading ? (
				<Loader />
			) : (
				designationId &&
				designation?.doc && (
					<UpdateForm
						update={updateDesignation}
						task="Designation"
						isOpen={isUpdateModalOpen}
						onClose={closeUpdateModal}
						item={designation?.doc}
					/>
				)
			)}
		</>
	);
};

export default Designations;
