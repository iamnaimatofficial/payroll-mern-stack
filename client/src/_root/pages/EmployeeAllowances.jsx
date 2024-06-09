import { useEffect, useState } from "react";
import {
	useCreateEmployeeAllowanceMutation,
	useGetEmployeeAllowanceDetailsQuery,
} from "../../query/services/employeeAllowances";
import EmployeeWagesForm from "./../../components/shared/form/EmployeeWagesForm";
import toast from "react-hot-toast";
import Loader from "../../components/shared/Loader";
import { useGetAllowancesQuery } from "../../query/services/allowancesApi";
import { useNavigate } from "react-router-dom";

const EmployeeAllowances = () => {
	const [allowanceValues, setAllowanceValues] = useState([]);
	const [employeeId, setEmployeeId] = useState("");
	const navigate = useNavigate();

	const [
		createEmployeeAllowance,
		{ isLoading: createLoading, error: createError },
	] = useCreateEmployeeAllowanceMutation();

	const {
		data: allowances,
		isLoading: isAllowancesLoading,
		error: allowancesError,
	} = useGetAllowancesQuery({});

	const {
		data: employeeAllowances,
		isLoading: employeeAllowancesLoading,
		refetch: refetchEmployeeAllowances,
	} = useGetEmployeeAllowanceDetailsQuery(employeeId, { skip: !employeeId });

	useEffect(() => {
		if (createError) {
			toast.error(createError?.data?.message);
		}
	}, [createError]);

	useEffect(() => {
		if (employeeAllowances && allowances) {
			const initialAllowanceValues = allowances.doc.map((allowance) => {
				const employeeAllowance = employeeAllowances?.doc?.allowances?.find(
					(allowanceItem) => allowanceItem.allowance._id === allowance._id
				);
				return {
					allowance: allowance._id,
					amount: employeeAllowance?.amount ?? 0,
				};
			});
			setAllowanceValues(initialAllowanceValues);
		}
	}, [employeeAllowances, allowances]);

	const handleAllowanceChange = (allowanceId, amount) => {
		setAllowanceValues((prevValues) => {
			const existingAllowanceIndex = prevValues.findIndex(
				(wages) => wages.allowance === allowanceId
			);

			if (existingAllowanceIndex !== -1) {
				// Update existing Allowance
				const updatedAllowances = [...prevValues];
				updatedAllowances[existingAllowanceIndex] = {
					allowance: allowanceId,
					amount,
				};
				return updatedAllowances;
			} else {
				// Add new Allowance
				return [...prevValues, { allowance: allowanceId, amount }];
			}
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (employeeId) {
			try {
				await createEmployeeAllowance({
					employeeId,
					allowances: allowanceValues,
				}).unwrap();
				toast.success("Successfully added/updated Allowances.");
				refetchEmployeeAllowances();
				navigate("/payroll");
			} catch (error) {
				console.log(error);
			}
		}
	};

	const renderAllowanceInputs = () => {
		if (employeeAllowancesLoading) return <Loader />;

		return allowances?.doc?.map((allowance) => {
			const allowanceId = allowance._id;
			const allowanceName = allowance.name;

			const allowanceAmount =
				allowanceValues.find((item) => item.allowance === allowanceId)
					?.amount ?? 0;

			return (
				<td
					key={`${employeeId}-${allowanceId}`}
					className="text-center flex flex-col gap-1 place-items-center"
				>
					<label htmlFor={allowanceName}>{allowanceName}</label>
					<input
						type="number"
						value={allowanceAmount}
						name={allowanceName}
						onChange={(e) =>
							handleAllowanceChange(allowanceId, parseFloat(e.target.value))
						}
						className="w-full p-3 "
						min={0}
					/>
				</td>
			);
		});
	};

	if (allowancesError) {
		toast.error("Allowance Error");
		return null; // return early to avoid rendering the rest of the component
	}

	return (
		<>
			{isAllowancesLoading ? (
				<Loader />
			) : (
				<EmployeeWagesForm
					title="Add/Update Employee Allowances"
					action="Save Allowances"
					wageInputs={renderAllowanceInputs()}
					onSubmitHandler={handleSubmit}
					setEmployeeId={setEmployeeId}
					employeeId={employeeId}
					createLoading={createLoading}
				/>
			)}
		</>
	);
};

export default EmployeeAllowances;
