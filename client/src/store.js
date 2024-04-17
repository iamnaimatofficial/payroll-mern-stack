import { configureStore } from "@reduxjs/toolkit";
// import { setupListeners } from "@reduxjs/toolkit/query";
import { allowancesApi } from "./query/services/allowancesApi";

const store = configureStore({
	reducer: {
		[allowancesApi.reducerPath]: allowancesApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(allowancesApi.middleware),
	devTools: true,
});

// setupListeners(store.dispatch);

export default store;
