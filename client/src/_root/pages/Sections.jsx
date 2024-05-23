import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreationForm from "./../../components/shared/form/CreationForm";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";

import { Button } from "@material-tailwind/react";
import { FaPlus } from "react-icons/fa";
import {
	useCreateSectionMutation,
	useDeleteSectionMutation,
	useGetSectionsQuery,
} from "../../query/services/sectionApi";

const Sections = () => {
	const [deleteSection, deletingFetchState] = useDeleteSectionMutation();
	const {
		data: sections,
		isLoading: isSectionsLoading,
		isError: isSectionsError,
		error: sectionsError,
		refetch: refetchSections,
	} = useGetSectionsQuery({});

	const [
		createSection,
		{
			isLoading: isCreatingSection,
			isSuccess: isCreateSectionSuccess,
			isError: isCreateSectionError,
			error: createSectionError,
		},
	] = useCreateSectionMutation();

	useEffect(() => {
		if (isCreateSectionSuccess && !isCreateSectionError) {
			toast.success("Section created successfully.");
			// Refetch Sections data after successful creation
			refetchSections();
		} else if (isCreateSectionError && createSectionError?.data?.message) {
			toast.error(
				`${createSectionError.status}: ${createSectionError.data.message}`
			);
		}
	}, [
		createSectionError,
		isCreateSectionError,
		isCreateSectionSuccess,
		refetchSections,
	]);

	const [isModalOpen, setIsModalOpen] = useState(false);

	// Function to open the modal
	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	if (isSectionsLoading || isCreatingSection) {
		return <Loader />;
	}

	if (isSectionsError || sectionsError) {
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {sectionsError.message}
			</div>
		);
	}

	return (
		<>
			<div className="flex justify-between items-center mb-4 mx-8 border-b-2 py-3">
				<h1 className="text-4xl text-green-600 font-bold ">Sections</h1>
				<Button
					variant="gradient"
					color="green"
					onClick={openModal}
					className="flex items-center justify-center gap-2"
				>
					<FaPlus className="h-5 w-5" />
					<span>Add Section</span>
				</Button>
			</div>

			<div>
				{sections && sections?.doc?.length > 0 ? (
					<TableView
						data={sections?.doc || []}
						refetch={refetchSections}
						deleteItem={deleteSection}
						deletingFetchState={deletingFetchState}
					/>
				) : (
					<div className="p-8">
						<h3 className="text-2xl text-blue-gray-800 bg-blue-gray-50 p-4">
							Sections not found in database!
						</h3>
					</div>
				)}
			</div>

			<CreationForm
				create={createSection}
				task="Section"
				isOpen={isModalOpen}
				onClose={closeModal}
			/>
		</>
	);
};

export default Sections;
