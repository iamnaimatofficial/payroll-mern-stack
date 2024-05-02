import { useEffect } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateScaleMutation,
	useGetScalesQuery,
} from "../../query/services/scalesApi";

const Scales = () => {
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
			<CreationForm create={createScale} task="Scale" />
			<div className="border mx-8 border-gray-200"></div>
			{scales && scales?.doc?.length > 0 ? (
				<TableView data={scales?.doc || []} />
			) : (
				<div className="p-8">
					<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
						Scales not found in database!
					</h3>
				</div>
			)}
		</>
	);
};

export default Scales;
