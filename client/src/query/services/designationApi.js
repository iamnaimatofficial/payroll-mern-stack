import { DESIGNATIONS_URL } from "../../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const designationsApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createDesignation: builder.mutation({
			query: (designation) => ({
				url: DESIGNATIONS_URL,
				method: "POST",
				body: designation,
			}),
		}),
		getDesignations: builder.query({
			query: () => ({
				url: DESIGNATIONS_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getDesignationDetails: builder.query({
			query: (id) => ({
				url: `${DESIGNATIONS_URL}/:${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateDesignation: builder.mutation({
			query: (designation) => ({
				url: `${DESIGNATIONS_URL}/:${designation._id}`,
				method: "PUT",
				body: designation,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteDesignation: builder.mutation({
			query: (id) => ({
				url: `${DESIGNATIONS_URL}/:${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetDesignationsQuery,
	useGetDesignationDetailsQuery,
	useDeleteDesignationMutation,
	useCreateDesignationMutation,
	useUpdateDesignationMutation,
} = designationsApi;
