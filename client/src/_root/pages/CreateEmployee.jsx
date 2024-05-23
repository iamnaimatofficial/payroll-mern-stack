import { useEffect, useState } from "react";
import EmployeeForm from "../../components/shared/form/EmployeeForm";
import { useGetScalesQuery } from "../../query/services/scalesApi";
import { useGetSectionsQuery } from "../../query/services/sectionApi";
import { useGetDesignationsQuery } from "../../query/services/designationApi";
import { useCreateEmployeeMutation } from "../../query/services/employeesApi";
import Loader from "./../../components/shared/Loader";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Typography } from "@material-tailwind/react";

const CreateEmployee = () => {
	const [formData, setFormData] = useState({
		name: "",
		fatherName: "",
		email: "",
		employeeType: "",
		section: "",
		basicPay: "",
		phoneNumber: "",
		whatsApp: "",
		dob: "",
		gender: "male",
		entryDate: "",
		status: "active",
		NTN: "",
		designation: "",
		scale: "",
		permanentAddress: "",
		postingCity: "",
	});

	const { data: scales, isLoading: isScalesLoading } = useGetScalesQuery();

	const { data: sections, isLoading: isSectionLoading } = useGetSectionsQuery();

	const { data: designations, isLoading: isDesignationsLoading } =
		useGetDesignationsQuery();

	const [
		createEmployee,
		{
			isLoading: isCreatingEmployee,
			isSuccess: isCreateEmployeeSuccess,
			isError: isCreateEmployeeError,
			error: createEmployeeError,
		},
	] = useCreateEmployeeMutation();

	const navigate = useNavigate();

	useEffect(() => {
		if (isCreateEmployeeSuccess) {
			toast.success("Employee created successfully");
			navigate("/employees");
		}

		if (isCreateEmployeeError && createEmployeeError) {
			console.log(createEmployeeError);
			toast.error(createEmployeeError?.data?.message);
		}
	}, [
		createEmployeeError,
		isCreateEmployeeError,
		isCreateEmployeeSuccess,
		navigate,
	]);

	const handleChange = (e) => {
		console.log(e.target.value);
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		try {
			createEmployee(formData);
		} catch (error) {
			console.error(error);
			toast.error(error);
		}
	};

	if (
		isScalesLoading ||
		isScalesLoading ||
		isDesignationsLoading ||
		isSectionLoading
	) {
		return <Loader />;
	}

	return (
		<div className="p-6">
			<Typography
				variant="h4"
				className=" text-blue-gray-700 mb-4 py-2 border-b-2"
			>
				Employee Form
			</Typography>
			<EmployeeForm
				handleChange={handleChange}
				formData={formData}
				handleSubmit={handleSubmit}
				sections={sections?.doc}
				scales={scales?.doc}
				designations={designations?.doc}
				isCreating={isCreatingEmployee}
			/>
		</div>
	);
};

export default CreateEmployee;
