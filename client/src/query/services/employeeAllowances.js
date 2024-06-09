import { EMPLOYEE_ALLOWANCES_URL } from "../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const EmployeeAllowancesApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createEmployeeAllowance: builder.mutation({
			query: (employeeAllowance) => ({
				url: EMPLOYEE_ALLOWANCES_URL,
				method: "POST",
				body: employeeAllowance,
			}),
		}),
		getEmployeeAllowances: builder.query({
			query: () => ({
				url: EMPLOYEE_ALLOWANCES_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getEmployeeAllowanceDetails: builder.query({
			query: (id) => ({
				url: `${EMPLOYEE_ALLOWANCES_URL}/${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateEmployeeAllowance: builder.mutation({
			query: (employeeAllowance) => ({
				url: `${EMPLOYEE_ALLOWANCES_URL}/${employeeAllowance._id}`,
				method: "PUT",
				body: employeeAllowance,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteEmployeeAllowance: builder.mutation({
			query: (id) => ({
				url: `${EMPLOYEE_ALLOWANCES_URL}/${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetEmployeeAllowancesQuery,
	useGetEmployeeAllowanceDetailsQuery,
	useDeleteEmployeeAllowanceMutation,
	useCreateEmployeeAllowanceMutation,
	useUpdateEmployeeAllowanceMutation,
} = EmployeeAllowancesApi;
