import { useNavigate, useParams } from "react-router-dom";
import { useGetDesignationsQuery } from "../../query/services/designationApi";
import { useGetScalesQuery } from "../../query/services/scalesApi";
import { useGetSectionsQuery } from "../../query/services/sectionApi";
import { useEffect, useState } from "react";
import {
	useGetEmployeeDetailsQuery,
	useUpdateEmployeeMutation,
} from "../../query/services/employeesApi";
import EmployeeForm from "../../components/shared/form/EmployeeForm";
import toast from "react-hot-toast";
import { Typography } from "@material-tailwind/react";
import Loader from "../../components/shared/Loader";

const EditEmployee = () => {
	const { employeeId } = useParams();
	const navigate = useNavigate();

	const {
		data: employee,
		isLoading: employeeLoading,
		error: employeeError,
	} = useGetEmployeeDetailsQuery(employeeId);

	const [
		updateEmployee,
		{
			isLoading: isUpdatingEmployee,
			isSuccess: updateEmployeeSuccess,
			error: updateEmployeeError,
		},
	] = useUpdateEmployeeMutation();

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
		cnic: "",
		gender: "Male",
		entryDate: "",
		status: "Active",
		NTN: "",
		designation: "",
		scale: "",
		permanentAddress: "",
		postingCity: "",
	});

	useEffect(() => {
		if (employee?.doc) {
			const employeeData = employee?.doc;
			setFormData({
				name: employeeData.name,
				fatherName: employeeData.fatherName,
				email: employeeData.email,
				employeeType: employeeData.employeeType,
				section: employeeData.section._id,
				basicPay: employeeData.basicPay,
				phoneNumber: employeeData.phoneNumber,
				whatsApp: employeeData.whatsApp,
				cnic: employeeData.cnic,
				dob: employeeData.dob.toString().split("T")[0],
				gender: employeeData.gender,
				entryDate: employeeData.entryDate.toString().split("T")[0],
				status: employeeData.status,
				NTN: employeeData.NTN,
				designation: employeeData.designation._id,
				scale: employeeData.scale._id,
				permanentAddress: employeeData.permanentAddress,
				postingCity: employeeData.postingCity,
			});
		}
	}, [employee]);

	useEffect(() => {
		if (updateEmployeeSuccess && !employeeError && employeeId) {
			toast.success("Employee updated successfully.");
			navigate(`/employees/${employeeId}`);
		}
	}, [employeeError, employeeId, navigate, updateEmployeeSuccess]);

	const { data: scales, isLoading: isScalesLoading } = useGetScalesQuery();

	const { data: sections, isLoading: isSectionLoading } = useGetSectionsQuery();

	const { data: designations, isLoading: isDesignationsLoading } =
		useGetDesignationsQuery();

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await updateEmployee({ _id: employeeId, ...formData });
		} catch (error) {
			console.error(error);
			toast.error(error);
		}
	};

	if (
		employeeLoading ||
		isScalesLoading ||
		isDesignationsLoading ||
		isSectionLoading ||
		isUpdatingEmployee
	) {
		return <Loader />;
	}

	if (employeeError) {
		toast.error(`Error: ${employeeError?.data?.message}`);
		return null;
	}

	if (updateEmployeeError) {
		toast.error(`Error: ${updateEmployeeError?.data?.message}`);
		return null;
	}

	return (
		<div className="p-6">
			<Typography
				variant="h4"
				className=" text-blue-gray-700 mb-4 py-2 border-b-2"
			>
				Edit Employee Form
			</Typography>

			<EmployeeForm
				handleChange={handleChange}
				formData={formData}
				handleSubmit={handleSubmit}
				sections={sections?.doc}
				scales={scales?.doc}
				designations={designations?.doc}
				isCreating={isUpdatingEmployee}
			/>
		</div>
	);
};

export default EditEmployee;
