import { DEDUCTIONS_URL } from "../../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const deductionsApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createDeduction: builder.mutation({
			query: (deduction) => ({
				url: DEDUCTIONS_URL,
				method: "POST",
				body: deduction,
			}),
		}),
		getDeductions: builder.query({
			query: () => ({
				url: DEDUCTIONS_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getDeductionDetails: builder.query({
			query: (id) => ({
				url: `${DEDUCTIONS_URL}/:${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateDeduction: builder.mutation({
			query: (deduction) => ({
				url: `${DEDUCTIONS_URL}/:${deduction._id}`,
				method: "PUT",
				body: deduction,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteDeduction: builder.mutation({
			query: (id) => ({
				url: `${DEDUCTIONS_URL}/:${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetDeductionsQuery,
	useGetDeductionDetailsQuery,
	useDeleteDeductionMutation,
	useCreateDeductionMutation,
	useUpdateDeductionMutation,
} = deductionsApi;
