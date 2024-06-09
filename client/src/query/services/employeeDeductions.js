import { EMPLOYEE_DEDUCTIONS_URL } from "../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const EmployeeDeductionsApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createEmployeeDeduction: builder.mutation({
			query: (employeeDeduction) => ({
				url: EMPLOYEE_DEDUCTIONS_URL,
				method: "POST",
				body: employeeDeduction,
			}),
		}),
		getEmployeeDeductions: builder.query({
			query: () => ({
				url: EMPLOYEE_DEDUCTIONS_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getEmployeeDeductionDetails: builder.query({
			query: (id) => ({
				url: `${EMPLOYEE_DEDUCTIONS_URL}/${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateEmployeeDeduction: builder.mutation({
			query: (employeeDeduction) => ({
				url: `${EMPLOYEE_DEDUCTIONS_URL}/${employeeDeduction._id}`,
				method: "PUT",
				body: employeeDeduction,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteEmployeeDeduction: builder.mutation({
			query: (id) => ({
				url: `${EMPLOYEE_DEDUCTIONS_URL}/${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetEmployeeDeductionsQuery,
	useGetEmployeeDeductionDetailsQuery,
	useDeleteEmployeeDeductionMutation,
	useCreateEmployeeDeductionMutation,
	useUpdateEmployeeDeductionMutation,
} = EmployeeDeductionsApi;
