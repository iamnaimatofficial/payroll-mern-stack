/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import BankForm from "../../components/shared/form/BankForm";
import { useCreateEmployeeBankMutation } from "../../query/services/employeeBankApi";
import { useNavigate, useParams } from "react-router-dom";
import { Typography } from "@material-tailwind/react";

const CreateBankData = () => {
	const { employeeId } = useParams();

	const navigate = useNavigate();

	const [bankData, setBankData] = useState({
		employeeId,
		accountTitle: "",
		bank: "",
		accountNumber: "",
		branch: "",
		branchCode: "",
	});

	const [
		createEmployeeBank,
		{ isSuccess: createBankSuccess, error: createBankError },
	] = useCreateEmployeeBankMutation();

	const handleChange = (e) => {
		const { name, value } = e.target;
		setBankData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	useEffect(() => {
		if (createBankSuccess) {
			toast.success("Bank details created successfully.");
			navigate("/employees");
		}

		if (createBankError) {
			toast.error(createBankError.data.message);
		}
	}, [createBankError, createBankSuccess, navigate]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			console.log(bankData);
			await createEmployeeBank(bankData);
		} catch (error) {
			console.error(error);
			toast.error(error);
		}
	};

	return (
		<div className="p-8 mx-auto">
			<Typography
				variant="h4"
				className=" text-blue-gray-700 mb-4 py-2 border-b-2"
			>
				Bank Form
			</Typography>
			<BankForm
				bankData={bankData}
				handleChange={handleChange}
				handleSubmit={handleSubmit}
			/>
		</div>
	);
};

export default CreateBankData;
