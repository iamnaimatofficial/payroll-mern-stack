import { SECTIONS_URL } from "../../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const sectionsApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createSection: builder.mutation({
			query: (section) => ({
				url: SECTIONS_URL,
				method: "POST",
				body: section,
			}),
		}),
		getSections: builder.query({
			query: () => ({
				url: SECTIONS_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getSectionDetails: builder.query({
			query: (id) => ({
				url: `${SECTIONS_URL}/:${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateSection: builder.mutation({
			query: (section) => ({
				url: `${SECTIONS_URL}/:${section._id}`,
				method: "PUT",
				body: section,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteSection: builder.mutation({
			query: (id) => ({
				url: `${SECTIONS_URL}/:${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetSectionsQuery,
	useGetSectionDetailsQuery,
	useDeleteSectionMutation,
	useCreateSectionMutation,
	useUpdateSectionMutation,
} = sectionsApi;
