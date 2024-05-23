import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateScaleMutation,
	useDeleteScaleMutation,
	useGetScalesQuery,
} from "../../query/services/scalesApi";
import { FaPlus } from "react-icons/fa";
import { Button } from "@material-tailwind/react";

const Scales = () => {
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

	useEffect(() => {
		if (isCreateScaleSuccess && !isCreateScaleError) {
			toast.success("Scale created successfully.");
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

	const [isModalOpen, setIsModalOpen] = useState(false);

	// Function to open the modal
	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	if (isCreatingScale || isScalesLoading) {
		return <Loader />;
	}

	if (isScalesError || scalesError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {scalesError.message}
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
		</>
	);
};

export default Scales;
