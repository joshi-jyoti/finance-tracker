"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppSelector } from "@/lib/hooks"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency, formatCurrency } from "@/lib/utils/currency"
import { TrendingUp, AlertTriangle, Info } from "lucide-react"

export function SpendingInsights() {
  const transactions = useAppSelector((state) => state.transactions.items)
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

  // Find highest spending category
  const highestCategory = Object.entries(spendingByCategory).sort(([, a], [, b]) => b - a)[0]

  // Calculate total spending
  const totalSpending = Object.values(spendingByCategory).reduce((sum, val) => sum + val, 0)

  // Generate insights
  const insights = []

  if (highestCategory) {
    const [category, amount] = highestCategory
    const percentage = (amount / totalSpending) * 100
    insights.push({
      icon: TrendingUp,
      title: "Highest Spending Category",
      description: `You spent ${formatCurrency(amount, baseCurrency)} on ${category}, which is ${percentage.toFixed(1)}% of your total expenses.`,
      type: "info" as const,
    })
  }

  // Check for categories with high spending
  Object.entries(spendingByCategory).forEach(([category, amount]) => {
    const percentage = (amount / totalSpending) * 100
    if (percentage > 40) {
      insights.push({
        icon: AlertTriangle,
        title: "High Spending Alert",
        description: `${category} accounts for ${percentage.toFixed(1)}% of your spending. Consider reviewing this category.`,
        type: "warning" as const,
      })
    }
  })

  // Add general tip
  insights.push({
    icon: Info,
    title: "Savings Tip",
    description: "Try to save at least 20% of your income each month for long-term financial health.",
    type: "info" as const,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div
                key={index}
                className={`flex gap-3 rounded-lg border p-4 ${
                  insight.type === "warning" ? "border-yellow-500/50 bg-yellow-500/5" : "border-border bg-muted/30"
                }`}
              >
                <Icon
                  className={`h-5 w-5 flex-shrink-0 ${insight.type === "warning" ? "text-yellow-600" : "text-primary"}`}
                />
                <div className="space-y-1">
                  <h4 className="font-medium leading-none">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
