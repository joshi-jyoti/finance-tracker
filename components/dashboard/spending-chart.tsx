"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppSelector } from "@/lib/hooks"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency } from "@/lib/utils/currency"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

export function SpendingChart() {
  const transactions = useAppSelector((state) => state.transactions.items)
  const categories = useAppSelector((state) => state.categories.items)
  const { data: exchangeData } = useGetExchangeRatesQuery("USD")

  const baseCurrency = "USD"
  const rates = exchangeData?.conversion_rates || { USD: 1 }

  // Calculate spending by category
  const spendingByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc, t) => {
        const converted = convertCurrency(t.amount, t.currency, baseCurrency, rates)
        acc[t.category] = (acc[t.category] || 0) + converted
        return acc
      },
      {} as Record<string, number>,
    )

  const chartData = Object.entries(spendingByCategory).map(([category, amount]) => {
    const categoryData = categories.find((c) => c.name === category)
    return {
      name: category,
      value: amount,
      color: categoryData?.color || "#8b5cf6",
    }
  })

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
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
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground">
            No expense data available
          </div>
        )}
      </CardContent>
    </Card>
  )
}
