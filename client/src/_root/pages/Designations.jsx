import { useEffect } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import {
	useCreateDesignationMutation,
	useGetDesignationsQuery,
} from "../../query/services/designationApi";

const Designations = () => {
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
			<CreationForm create={createDesignation} task="Designation" />
			<div className="border mx-8 border-gray-200"></div>
			{designations && designations?.doc?.length > 0 ? (
				<TableView data={designations?.doc || []} />
			) : (
				<div className="p-8">
					<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
						Designations not found in database!
					</h3>
				</div>
			)}
		</>
	);
};

export default Designations;
