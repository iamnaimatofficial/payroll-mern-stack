import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateScaleMutation,
	useDeleteScaleMutation,
	useGetScaleDetailsQuery,
	useGetScalesQuery,
	useUpdateScaleMutation,
} from "../../query/services/scalesApi";
import { FaPlus } from "react-icons/fa";
import { Button } from "@material-tailwind/react";
import UpdateForm from "../../components/shared/form/UpdateForm.";

const Scales = () => {
	const [scaleId, setscaleId] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

	const [deleteScale, deletingFetchState] = useDeleteScaleMutation();
	const {
		data: scales,
		isLoading: isScalesLoading,
		isError: isScalesError,
		error: scalesError,
		refetch: refetchScales,
	} = useGetScalesQuery({});

	const [
		createScale,
		{
			isLoading: isCreatingScale,
			isSuccess: isCreateScaleSuccess,
			isError: isCreateScaleError,
			error: createScaleError,
		},
	] = useCreateScaleMutation();

	const {
		data: scale,
		isLoading: scaleLoading,
		error: scaleError,
	} = useGetScaleDetailsQuery(scaleId, {
		skip: !scaleId,
	});

	const [
		updateScale,
		{
			isLoading: isUpdatingScale,
			isSuccess: isUpdateScaleSuccess,
			isError: isUpdateScaleError,
			error: updateScaleError,
		},
	] = useUpdateScaleMutation();

	useEffect(() => {
		if (isCreateScaleSuccess && !isCreateScaleError) {
			toast.success("New scale created successfully.");
			// Refetch Scales data after successful creation
			refetchScales();
		} else if (isCreateScaleError && createScaleError?.data?.message) {
			toast.error(
				`${createScaleError.status}: ${createScaleError.data.message}`
			);
		}
	}, [
		createScaleError,
		isCreateScaleError,
		isCreateScaleSuccess,
		refetchScales,
	]);

	useEffect(() => {
		if (isUpdateScaleSuccess && !isUpdateScaleError) {
			toast.success("Scale updated successfully");
			refetchScales();
		} else if (isUpdateScaleError && updateScaleError?.data?.message) {
			toast.error(
				`${updateScaleError.status}: ${updateScaleError.data.message}`
			);
		}
	}, [
		isUpdateScaleError,
		isUpdateScaleSuccess,
		refetchScales,
		updateScaleError,
	]);

	// Function to open the modal
	const openModal = () => setIsModalOpen(true);

	const closeModal = () => setIsModalOpen(false);

	const openUpdateModal = () => setIsUpdateModalOpen(true);

	const closeUpdateModal = () => {
		setIsUpdateModalOpen(false);
		setscaleId("");
	};

	const editHandler = (id) => {
		setscaleId(id);
		openUpdateModal();
		console.log(id);
	};

	if (isCreatingScale || isScalesLoading || isUpdatingScale) {
		return <Loader />;
	}

	if (isScalesError || scalesError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {scalesError.message}
			</div>
		);
	}

	if (scaleError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {scaleError.message}
			</div>
		);
	}

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Scales</h1>
				<Button
					variant="gradient"
					color="green"
					onClick={openModal}
					className="flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					<span>Add Scale</span>
				</Button>
			</div>

			<div>
				{scales && scales?.doc?.length > 0 ? (
					<TableView
						data={scales?.doc || []}
						refetch={refetchScales}
						deleteItem={deleteScale}
						deletingFetchState={deletingFetchState}
						editHandler={editHandler}
					/>
				) : (
					<div className="p-8">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Scales not found in database!
						</h3>
					</div>
				)}
			</div>

			<CreationForm
				create={createScale}
				task="Scale"
				isOpen={isModalOpen}
				onClose={closeModal}
			/>
			{scaleLoading ? (
				<Loader />
			) : (
				scaleId &&
				scale?.doc && (
					<UpdateForm
						update={updateScale}
						task="Scale"
						isOpen={isUpdateModalOpen}
						onClose={closeUpdateModal}
						item={scale?.doc}
					/>
				)
			)}
		</>
	);
};

export default Scales;
