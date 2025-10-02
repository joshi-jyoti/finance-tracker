"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppSelector } from "@/lib/hooks"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency, formatCurrency } from "@/lib/utils/currency"
import { TrendingUp, TrendingDown, Wallet, DollarSign } from "lucide-react"

export function SummaryCards() {
  const transactions = useAppSelector((state) => state.transactions.items)
  const { data: exchangeData } = useGetExchangeRatesQuery("USD")

  const baseCurrency = "USD"
  const rates = exchangeData?.conversion_rates || { USD: 1 }

  // Convert all transactions to base currency and calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => {
      const converted = convertCurrency(t.amount, t.currency, baseCurrency, rates)
      return sum + converted
    }, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => {
      const converted = convertCurrency(t.amount, t.currency, baseCurrency, rates)
      return sum + converted
    }, 0)

  const savings = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0

  return (
    <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">Total Income</CardTitle>
          <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-lg sm:text-2xl font-bold">{formatCurrency(totalIncome, baseCurrency)}</div>
          <p className="text-[10px] sm:text-xs text-muted-foreground">All time earnings</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">Total Expenses</CardTitle>
          <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-lg sm:text-2xl font-bold">{formatCurrency(totalExpenses, baseCurrency)}</div>
          <p className="text-[10px] sm:text-xs text-muted-foreground">All time spending</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">Net Savings</CardTitle>
          <Wallet className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-lg sm:text-2xl font-bold">{formatCurrency(savings, baseCurrency)}</div>
          <p className="text-[10px] sm:text-xs text-muted-foreground">{savingsRate.toFixed(1)}% savings rate</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">Transactions</CardTitle>
          <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-lg sm:text-2xl font-bold">{transactions.length}</div>
          <p className="text-[10px] sm:text-xs text-muted-foreground">Total recorded</p>
        </CardContent>
      </Card>
    </div>
  )
}
