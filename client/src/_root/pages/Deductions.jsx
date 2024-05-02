import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import classNames from "classnames";
import TableView from "../../components/shared/TableView";
import Loader from "../../components/shared/Loader";

import {
	useCreateDeductionMutation,
	useGetDeductionsQuery,
} from "../../query/services/deductionApi";

const Deductions = () => {
	const [name, setName] = useState("");

	const {
		data: deductions,
		isLoading: isDeductionsLoading,
		isError: isDeductionsError,
		error: deductionsError,
		refetch: refetchDeductions,
	} = useGetDeductionsQuery({});

	console.log(deductions);

	const [
		createDeduction,
		{
			isLoading: isCreatingDeduction,
			isSuccess: isCreateDeductionSuccess,
			isError: isCreateDeductionError,
			error: createDeductionError,
		},
	] = useCreateDeductionMutation();

	useEffect(() => {
		if (isCreateDeductionSuccess) {
			toast.success("deduction created successfully.");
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

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		try {
			await createDeduction({ name });
			setName("");
		} catch (err) {
			console.error("Error creating deduction:", err);
			toast.error("Error creating deduction");
		}
	};

	return (
		<>
			{isCreatingDeduction && <Loader />}
			{isDeductionsLoading ? (
				<Loader />
			) : isDeductionsError ? (
				<div className="text-red-400 text-center min-w-full m-auto">
					Error: {deductionsError.message}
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
										Deduction
									</label>
									<input
										className={classNames(
											"shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
										)}
										id="name"
										type="text"
										placeholder="enter the deduction name"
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
					<TableView data={deductions?.doc || []} />
				</>
			)}
		</>
	);
};

export default Deductions;
