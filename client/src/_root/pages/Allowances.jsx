import { useState } from "react";
import {
	useCreateAllowanceMutation,
	useGetAllowancesQuery,
} from "../../query/services/allowancesApi";
import InputModal from "../../components/shared/form/InputModal";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import toast from "react-hot-toast";

const Allowances = () => {
	const [name, setName] = useState("");
	const [show, setShow] = useState(false);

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

	console.log(createAllowanceError);
	console.log(isCreateAllowanceError);

	const handleClose = () => setShow(false);
	const handleShowInput = () => setShow(true);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		try {
			await createAllowance({ name });
			setName("");
			handleClose();
			if (isCreateAllowanceSuccess) {
				refetchAllowances(); // Refetch allowances data after successful creation
				toast.success("Allowance created successfully.");
			}
		} catch (error) {
			console.error("Error creating allowance:", error);
		}
	};

	if (createAllowanceError?.data?.message) {
		toast.error(
			`${createAllowanceError.status}: ${createAllowanceError.data.message}`
		);
	}

	if (isAllowancesError)
		return (
			<div className="text-red-400 text-center min-w-full m-auto">
				Error: {allowancesError.message}
			</div>
		);

	return (
		<>
			<button onClick={handleShowInput} className="btn primary-btn">
				Add Allowance
			</button>
			{isCreatingAllowance && <Loader />}
			{isAllowancesLoading ? (
				<Loader />
			) : isAllowancesError ? (
				<div className="text-red-400 text-center min-w-full m-auto">
					Error: {allowancesError.message}
				</div>
			) : (
				<>
					<TableView data={allowances?.doc || []} />
					<InputModal
						name={name}
						setName={setName}
						taskName={"Allowance"}
						show={show}
						handleClose={handleClose}
						submitHandler={handleSubmit}
					/>
				</>
			)}
		</>
	);
};

export default Allowances;
