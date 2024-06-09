import { EMPLOYEE_BANK_URL } from "../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const EmployeeBanksApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createEmployeeBank: builder.mutation({
			query: (employeeBank) => ({
				url: EMPLOYEE_BANK_URL,
				method: "POST",
				body: employeeBank,
			}),
		}),
		getEmployeeBanks: builder.query({
			query: () => ({
				url: EMPLOYEE_BANK_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getEmployeeBankDetails: builder.query({
			query: (id) => ({
				url: `${EMPLOYEE_BANK_URL}/${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateEmployeeBank: builder.mutation({
			query: (employeeBank) => ({
				url: `${EMPLOYEE_BANK_URL}/${employeeBank._id}`,
				method: "PUT",
				body: employeeBank,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteEmployeeBank: builder.mutation({
			query: (id) => ({
				url: `${EMPLOYEE_BANK_URL}/${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetEmployeeBanksQuery,
	useGetEmployeeBankDetailsQuery,
	useDeleteEmployeeBankMutation,
	useCreateEmployeeBankMutation,
	useUpdateEmployeeBankMutation,
} = EmployeeBanksApi;
