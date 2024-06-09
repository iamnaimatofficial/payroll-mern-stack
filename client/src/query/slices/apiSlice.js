import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../../utils/constants";

const baseQuery = fetchBaseQuery({
	baseUrl: BASE_URL,
	prepareHeaders: (headers) => {
		const userInfo = localStorage.getItem("userInfo");
		const user = JSON.parse(userInfo);

		if (user) {
			headers.set("Authorization", `Bearer ${user?.accessToken}`);
		}

		return headers;
	},
});

export const apiSlice = createApi({
	baseQuery,
	credentials: "include",
	tagTypes: [
		"Allowance",
		"Deduction",
		"Designation",
		"Scale",
		"Section",
		"User",
		"Employee",
	],
	endpoints: () => ({}),
});
