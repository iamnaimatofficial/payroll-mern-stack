import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";

import {
	useCreateAllowanceMutation,
	useDeleteAllowanceMutation,
	useGetAllowancesQuery,
} from "../../query/services/allowancesApi";
import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";

const Allowances = () => {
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

	useEffect(() => {
		if (isCreateAllowanceSuccess && !isCreateAllowanceError) {
			toast.success("Allowance created successfully.");
			// Refetch allowances data after successful creation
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

	const [isModalOpen, setIsModalOpen] = useState(false);

	// Function to open the modal
	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	if (isCreatingAllowance || isAllowancesLoading) {
		return <Loader />;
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
		</>
	);
};

export default Allowances;
