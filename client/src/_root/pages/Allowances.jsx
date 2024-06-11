import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";

import {
	useCreateAllowanceMutation,
	useDeleteAllowanceMutation,
	useGetAllowanceDetailsQuery,
	useGetAllowancesQuery,
	useUpdateAllowanceMutation,
} from "../../query/services/allowancesApi";
import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";
import UpdateForm from "../../components/shared/form/UpdateForm.";

const Allowances = () => {
	const [allowanceId, setAllowanceId] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

	const [deleteAllowance, deletingFetchState] = useDeleteAllowanceMutation();
	const {
		data: allowances,
		isLoading: isAllowancesLoading,
		isError: isAllowancesError,
		error: allowancesError,
		refetch: refetchAllowances,
	} = useGetAllowancesQuery({});

	const [
		createAllowance,
		{
			isLoading: isCreatingAllowance,
			isSuccess: isCreateAllowanceSuccess,
			isError: isCreateAllowanceError,
			error: createAllowanceError,
		},
	] = useCreateAllowanceMutation();

	const {
		data: allowance,
		isLoading: allowanceLoading,
		error: allowanceError,
	} = useGetAllowanceDetailsQuery(allowanceId, {
		skip: !allowanceId,
	});
	const [
		updateAllowance,
		{
			isLoading: isUpdatingAllowance,
			isSuccess: isUpdateAllowanceSuccess,
			isError: isUpdateAllowanceError,
			error: updateAllowanceError,
		},
	] = useUpdateAllowanceMutation();

	useEffect(() => {
		if (isUpdateAllowanceSuccess && !isUpdateAllowanceError) {
			toast.success("Allowance updated successfully");
			refetchAllowances();
		} else if (isUpdateAllowanceError && updateAllowanceError?.data?.message) {
			toast.error(
				`${updateAllowanceError.status}: ${updateAllowanceError.data.message}`
			);
		}
	}, [
		isUpdateAllowanceError,
		isUpdateAllowanceSuccess,
		refetchAllowances,
		updateAllowanceError,
	]);

	useEffect(() => {
		refetchAllowances();
		if (isCreateAllowanceSuccess && !isCreateAllowanceError) {
			// Refetch allowances data after successful creation
			toast.success("New allowance added successfully");
			refetchAllowances();
		} else if (isCreateAllowanceError && createAllowanceError?.data?.message) {
			toast.error(
				`${createAllowanceError.status}: ${createAllowanceError.data.message}`
			);
		}
	}, [
		createAllowanceError,
		isCreateAllowanceError,
		isCreateAllowanceSuccess,
		refetchAllowances,
	]);

	// Function to open the modal
	const openModal = () => setIsModalOpen(true);

	const closeModal = () => setIsModalOpen(false);

	const openUpdateModal = () => setIsUpdateModalOpen(true);

	const closeUpdateModal = () => {
		setIsUpdateModalOpen(false);
		setAllowanceId("");
	};

	const editHandler = (id) => {
		setAllowanceId(id);
		openUpdateModal();
		console.log(id);
	};

	if (isCreatingAllowance || isAllowancesLoading || isUpdatingAllowance) {
		return <Loader />;
	}

	if (allowanceError) {
		return (
			<div className="text-red-400 bg-red-100 p-12 text-center min-w-full m-auto">
				Error: {allowanceError.message}
			</div>
		);
	}

	if (isAllowancesError || allowancesError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {allowancesError.message}
			</div>
		);
	}

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Allowances</h1>
				<Button
					variant="gradient"
					color="green"
					onClick={openModal}
					className="flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					<span>Add Allowance</span>
				</Button>
			</div>

			<div>
				{allowances && allowances?.doc?.length > 0 ? (
					<TableView
						data={allowances?.doc || []}
						refetch={refetchAllowances}
						deleteItem={deleteAllowance}
						deletingFetchState={deletingFetchState}
						editHandler={editHandler}
					/>
				) : (
					<div className="p-8">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Allowances not found in database!
						</h3>
					</div>
				)}
			</div>

			<CreationForm
				create={createAllowance}
				task="Allowance"
				isOpen={isModalOpen}
				onClose={closeModal}
			/>
			{allowanceLoading ? (
				<Loader />
			) : (
				allowanceId &&
				allowance?.doc && (
					<UpdateForm
						update={updateAllowance}
						task="Allowance"
						isOpen={isUpdateModalOpen}
						onClose={closeUpdateModal}
						item={allowance?.doc}
					/>
				)
			)}
		</>
	);
};

export default Allowances;
