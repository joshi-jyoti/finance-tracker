"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppSelector } from "@/lib/hooks"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency } from "@/lib/utils/currency"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function IncomeChart() {
  const transactions = useAppSelector((state) => state.transactions.items)
  const { data: exchangeData } = useGetExchangeRatesQuery("USD")

  const baseCurrency = "USD"
  const rates = exchangeData?.conversion_rates || { USD: 1 }

  // Calculate income by category
  const incomeByCategory = transactions
    .filter((t) => t.type === "income")
    .reduce(
      (acc, t) => {
        const converted = convertCurrency(t.amount, t.currency, baseCurrency, rates)
        acc[t.category] = (acc[t.category] || 0) + converted
        return acc
      },
      {} as Record<string, number>,
    )

  const chartData = Object.entries(incomeByCategory).map(([category, amount]) => ({
    category,
    amount,
  }))

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>Income Sources</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="category"
                stroke="hsl(var(--foreground))"
                tick={{ fill: "hsl(var(--foreground))" }}
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--foreground))" tick={{ fill: "hsl(var(--foreground))" }} fontSize={12} />
              <Tooltip
                formatter={(value: number) => `$${value.toFixed(2)}`}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  color: "hsl(var(--popover-foreground))",
                }}
              />
              <Legend wrapperStyle={{ color: "hsl(var(--foreground))" }} />
              <Bar dataKey="amount" fill="hsl(var(--primary))" name="Income" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground">
            No income data available
          </div>
        )}
      </CardContent>
    </Card>
  )
}
