import { configureStore } from "@reduxjs/toolkit";
// import { setupListeners } from "@reduxjs/toolkit/query";
import { allowancesApi } from "./query/services/allowancesApi";
import { apiSlice } from "./query/slices/apiSlice";

const store = configureStore({
	reducer: {
		[apiSlice.reducerPath]: apiSlice.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(allowancesApi.middleware),
	devTools: true,
});

// setupListeners(store.dispatch);

export default store;
