import { configureStore } from "@reduxjs/toolkit"
import transactionsReducer from "./features/transactions/transactionsSlice"
import categoriesReducer from "./features/categories/categoriesSlice"
import budgetReducer from "./features/budget/budgetSlice"
import { exchangeRateApi } from "./services/exchangeRateApi"

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    categories: categoriesReducer,
    budget: budgetReducer,
    [exchangeRateApi.reducerPath]: exchangeRateApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(exchangeRateApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
