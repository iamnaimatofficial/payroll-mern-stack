import { useEffect, useState } from "react";
import {
	useCreateEmployeeDeductionMutation,
	useGetEmployeeDeductionDetailsQuery,
} from "../../query/services/employeeDeductions";
import EmployeeWagesForm from "./../../components/shared/form/EmployeeWagesForm";
import toast from "react-hot-toast";
import { useGetDeductionsQuery } from "../../query/services/deductionApi";
import Loader from "../../components/shared/Loader";
import { useNavigate } from "react-router-dom";

const EmployeeDeductions = () => {
	const [deductionValues, setDeductionValues] = useState([]);

	const [
		createEmployeeDeduction,
		{ isLoading: createLoading, error: createError },
	] = useCreateEmployeeDeductionMutation();
	const [employeeId, setEmployeeId] = useState("");

	const {
		data: deductions,
		isLoading: isDeductionsLoading,
		error: deductionsError,
	} = useGetDeductionsQuery({});

	const {
		data: employeeDeductions,
		isLoading: employeeDeductionsLoading,
		refetch: refetchEmployeeDeductions,
	} = useGetEmployeeDeductionDetailsQuery(employeeId, { skip: !employeeId });

	useEffect(() => {
		if (createError) {
			toast.error(createError?.data?.message);
		}
	}, [createError]);

	useEffect(() => {
		if (employeeDeductions && deductions) {
			const initialDeductionValues = deductions.doc.map((deduction) => {
				const employeeDeduction = employeeDeductions?.doc?.deductions?.find(
					(deductionItem) => deductionItem.deduction._id === deduction._id
				);
				return {
					deduction: deduction._id,
					amount: employeeDeduction?.amount ?? 0,
				};
			});
			setDeductionValues(initialDeductionValues);
		}
	}, [employeeDeductions, deductions]);

	const handleDeductionChange = (deductionId, amount) => {
		setDeductionValues((prevValues) => {
			const existingDeductionIndex = prevValues?.findIndex(
				(wages) => wages.deduction === deductionId
			);

			if (existingDeductionIndex !== -1) {
				// Update existing Deduction
				const updatedDeductions = [...prevValues];
				updatedDeductions[existingDeductionIndex] = {
					deduction: deductionId,
					amount,
				};
				return updatedDeductions;
			} else {
				// Add new Deduction
				return [...prevValues, { deduction: deductionId, amount }];
			}
		});
	};

	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (employeeId) {
			try {
				await createEmployeeDeduction({
					employeeId,
					deductions: deductionValues,
				}).unwrap();
				toast.success("Successfully added/updated Deductions.");
				refetchEmployeeDeductions();
				navigate("/payroll");
			} catch (error) {
				console.log(error);
			}
		}
	};

	const renderDeductionInputs = () => {
		if (employeeDeductionsLoading) return <Loader />;

		return deductions?.doc?.map((deduction) => {
			const deductionId = deduction._id;
			const deductionName = deduction.name;

			const deductionAmount =
				deductionValues.find((item) => item.deduction === deductionId)
					?.amount ?? 0;

			return (
				<td
					key={`${employeeId}-${deductionId}`}
					className="text-center flex flex-col gap-1 place-items-center"
				>
					<label htmlFor={deductionName}>{deductionName}</label>
					<input
						type="number"
						value={deductionAmount}
						name={deductionName}
						onChange={(e) =>
							handleDeductionChange(deductionId, parseFloat(e.target.value))
						}
						className="w-full p-2"
						min={0}
					/>
				</td>
			);
		});
	};

	if (deductionsError) {
		return toast.error("Deduction Error");
	}

	return isDeductionsLoading ? (
		<Loader />
	) : (
		<EmployeeWagesForm
			title="Add/Update Employee Deductions"
			action="Save Deductions"
			wageInputs={renderDeductionInputs()}
			onSubmitHandler={handleSubmit}
			setEmployeeId={setEmployeeId}
			employeeId={employeeId}
			createLoading={createLoading}
		/>
	);
};

export default EmployeeDeductions;
