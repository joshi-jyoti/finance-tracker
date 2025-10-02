import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

interface ExchangeRateResponse {
  result: string
  base_code: string
  conversion_rates: Record<string, number>
  time_last_update_utc: string
  time_last_update_unix: number
  time_next_update_utc: string
  time_next_update_unix: number
}

export const exchangeRateApi = createApi({
  reducerPath: "exchangeRateApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/exchange-rates/" }),
  endpoints: (builder) => ({
    getExchangeRates: builder.query<ExchangeRateResponse, string>({
      query: (baseCurrency = "USD") => baseCurrency,
    }),
  }),
})

export const { useGetExchangeRatesQuery } = exchangeRateApi
