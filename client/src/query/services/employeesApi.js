import { EMPLOYEES_URL } from "../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const EmployeesApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createEmployee: builder.mutation({
			query: (Employee) => ({
				url: EMPLOYEES_URL,
				method: "POST",
				body: Employee,
			}),
		}),
		getEmployees: builder.query({
			query: () => ({
				url: EMPLOYEES_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getEmployeeDetails: builder.query({
			query: (id) => ({
				url: `${EMPLOYEES_URL}/${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateEmployee: builder.mutation({
			query: (employee) => ({
				url: `${EMPLOYEES_URL}/${employee._id}`,
				method: "PUT",
				body: employee,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteEmployee: builder.mutation({
			query: (id) => ({
				url: `${EMPLOYEES_URL}/${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetEmployeesQuery,
	useGetEmployeeDetailsQuery,
	useDeleteEmployeeMutation,
	useCreateEmployeeMutation,
	useUpdateEmployeeMutation,
} = EmployeesApi;
