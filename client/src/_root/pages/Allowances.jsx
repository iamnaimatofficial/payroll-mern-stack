import { useEffect, useState } from "react";
import {
	useCreateAllowanceMutation,
	useGetAllowancesQuery,
} from "../../query/services/allowancesApi";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";
import toast from "react-hot-toast";
import classNames from "classnames";

const Allowances = () => {
	const [name, setName] = useState("");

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
		if (isCreateAllowanceSuccess) {
			toast.success("Allowance created successfully.");
			refetchAllowances(); // Refetch allowances data after successful creation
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

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		try {
			await createAllowance({ name });
			setName("");
		} catch (err) {
			console.error("Error creating allowance:", err);
			toast.error("Error creating allowance");
		}
	};

	return (
		<>
			{isCreatingAllowance && <Loader />}
			{isAllowancesLoading ? (
				<Loader />
			) : isAllowancesError ? (
				<div className="text-red-400 text-center min-w-full m-auto">
					Error: {allowancesError.message}
				</div>
			) : (
				<>
					<div className="m-auto bg-white rounded-lg overflow-hidden shadow-md sm:my-6 sm:max-w-lg sm:w-full">
						<form
							onSubmit={handleSubmit}
							className="flex items-center justify-center"
						>
							<div className="bg-white flex-grow px-4 pt-2 pb-4 sm:p-6 sm:pb-4">
								<div className="mb-4">
									<label
										className="block text-gray-700 text-sm font-bold mb-2"
										htmlFor="name"
									>
										Allowance
									</label>
									<input
										className={classNames(
											"shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
										)}
										id="name"
										type="text"
										placeholder="enter the allowance name"
										autoFocus
										value={name}
										onChange={(e) => setName(e.target.value)}
									/>
								</div>
							</div>
							<div className="bg-gray-50 px-4 py-3 mt-5 sm:px-6">
								<button
									type="submit"
									className="w-full sm:w-auto btn primary-btn"
								>
									Add
								</button>
							</div>
						</form>
					</div>
					<div className="border mx-8 border-gray-200"></div>
					<TableView data={allowances?.doc || []} />
				</>
			)}
		</>
	);
};

export default Allowances;
