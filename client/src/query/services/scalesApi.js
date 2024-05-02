import { SCALES_URL } from "../../../utils/constants";
import { apiSlice } from "../slices/apiSlice";

export const scalesApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		createScale: builder.mutation({
			query: (scale) => ({
				url: SCALES_URL,
				method: "POST",
				body: scale,
			}),
		}),
		getScales: builder.query({
			query: () => ({
				url: SCALES_URL,
			}),
			keepUnusedDataFor: 5,
		}),
		getScaleDetails: builder.query({
			query: (id) => ({
				url: `${SCALES_URL}/:${id}`,
			}),
			keepUnusedDataFor: 5,
		}),
		updateScale: builder.mutation({
			query: (scale) => ({
				url: `${SCALES_URL}/:${scale._id}`,
				method: "PUT",
				body: scale,
			}),
			keepUnusedDataFor: 5,
		}),
		deleteScale: builder.mutation({
			query: (id) => ({
				url: `${SCALES_URL}/:${id}`,
				method: "DELETE",
			}),
			keepUnusedDataFor: 5,
		}),
	}),
});

export const {
	useGetScalesQuery,
	useGetScaleDetailsQuery,
	useDeleteScaleMutation,
	useCreateScaleMutation,
	useUpdateScaleMutation,
} = scalesApi;
