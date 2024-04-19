import { ALLOWANCES_URL } from "../../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const allowancesApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createAllowance: builder.mutation({
			query: (allowance) => ({
				url: ALLOWANCES_URL,
				method: "POST",
				body: allowance,
			}),
		}),
		getAllowances: builder.query({
			query: () => ({
				url: ALLOWANCES_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getAllowanceDetails: builder.query({
			query: (id) => ({
				url: `${ALLOWANCES_URL}/:${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateAllowance: builder.mutation({
			query: (allowance) => ({
				url: `${ALLOWANCES_URL}/:${allowance._id}`,
				method: "PUT",
				body: allowance,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteAllowance: builder.mutation({
			query: (id) => ({
				url: `${ALLOWANCES_URL}/:${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetAllowancesQuery,
	useGetAllowanceDetailsQuery,
	useDeleteAllowanceMutation,
	useCreateAllowanceMutation,
	useUpdateAllowanceMutation,
} = allowancesApi;
