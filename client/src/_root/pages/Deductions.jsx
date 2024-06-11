import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";

import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import CreationForm from "../../components/shared/form/CreationForm";

import {
	useCreateDeductionMutation,
	useDeleteDeductionMutation,
	useGetDeductionDetailsQuery,
	useGetDeductionsQuery,
	useUpdateDeductionMutation,
} from "../../query/services/deductionApi";
import UpdateForm from "../../components/shared/form/UpdateForm.";

const Deductions = () => {
	const [deleteDeduction, deletingFetchState] = useDeleteDeductionMutation();
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
	const [deductionId, setDeductionId] = useState("");

	const {
		data: deduction,
		error: deductionError,
		loading: deductionLoading,
	} = useGetDeductionDetailsQuery(deductionId, { skip: !deductionId });

	const {
		data: deductions,
		isLoading: isDeductionsLoading,
		isError: isDeductionsError,
		error: deductionsError,
		refetch: refetchDeductions,
	} = useGetDeductionsQuery({});

	const [
		createDeduction,
		{
			isLoading: isCreatingDeduction,
			isSuccess: isCreateDeductionSuccess,
			isError: isCreateDeductionError,
			error: createDeductionError,
		},
	] = useCreateDeductionMutation();
	const [
		updateDeduction,
		{
			isLoading: isUpdatingDeduction,
			isSuccess: isUpdateDeductionSuccess,
			isError: isUpdateDeductionError,
			error: updateDeductionError,
		},
	] = useUpdateDeductionMutation();

	useEffect(() => {
		if (isCreateDeductionSuccess) {
			toast.success("New deduction added successfully.");
			// Refetch deductions data after successful creation
			refetchDeductions();
		} else if (isCreateDeductionError && createDeductionError?.data?.message) {
			toast.error(
				`${createDeductionError.status}: ${createDeductionError.data.message}`
			);
		}
	}, [
		createDeductionError,
		isCreateDeductionError,
		isCreateDeductionSuccess,
		refetchDeductions,
	]);
	useEffect(() => {
		if (isUpdateDeductionSuccess) {
			toast.success("Deduction updated successfully.");
			// Refetch deductions data after successful creation
			refetchDeductions();
		} else if (isUpdateDeductionError && updateDeductionError?.data?.message) {
			toast.error(
				`${updateDeductionError.status}: ${updateDeductionError.data.message}`
			);
		}
	}, [
		isUpdateDeductionError,
		isUpdateDeductionSuccess,
		refetchDeductions,
		updateDeductionError,
	]);

	const [isModalOpen, setIsModalOpen] = useState(false);

	// Function to open the modal
	const openModal = () => setIsModalOpen(true);

	const closeModal = () => setIsModalOpen(false);

	const openUpdateModal = () => setIsUpdateModalOpen(true);

	const closeUpdateModal = () => {
		setIsUpdateModalOpen(false);
		setDeductionId("");
	};

	const editHandler = (id) => {
		setDeductionId(id);
		openUpdateModal();
		console.log(id);
	};

	if (isCreatingDeduction || isDeductionsLoading || isUpdatingDeduction) {
		return <Loader />;
	}

	if (isDeductionsError || deductionsError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {deductionsError.message}
			</div>
		);
	}

	if (deductionError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {deductionError.message}
			</div>
		);
	}

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Deductions</h1>
				<Button
					variant="gradient"
					color="green"
					onClick={openModal}
					className="flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					<span>Add Deduction</span>
				</Button>
			</div>

			<div>
				{deductions && deductions?.doc?.length > 0 ? (
					<TableView
						data={deductions?.doc || []}
						refetch={refetchDeductions}
						deleteItem={deleteDeduction}
						deletingFetchState={deletingFetchState}
						editHandler={editHandler}
					/>
				) : (
					<div className="p-8">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Deductions not found in database!
						</h3>
					</div>
				)}
			</div>

			<CreationForm
				create={createDeduction}
				task="Deduction"
				isOpen={isModalOpen}
				onClose={closeModal}
			/>
			{deductionLoading ? (
				<Loader />
			) : (
				deductionId &&
				deduction?.doc && (
					<UpdateForm
						update={updateDeduction}
						task="Deduction"
						isOpen={isUpdateModalOpen}
						onClose={closeUpdateModal}
						item={deduction?.doc}
					/>
				)
			)}
		</>
	);
};

export default Deductions;
