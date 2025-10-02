"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { deleteBudgetGoal } from "@/lib/features/budget/budgetSlice"
import { useGetExchangeRatesQuery } from "@/lib/services/exchangeRateApi"
import { convertCurrency, formatCurrency } from "@/lib/utils/currency"
import { Trash2, AlertCircle, CheckCircle2 } from "lucide-react"
import { useState } from "react"
import { BudgetDialog } from "./budget-dialog"
import type { BudgetGoal } from "@/lib/features/budget/budgetSlice"

export function BudgetGoals() {
  const dispatch = useAppDispatch()
  const budgetGoals = useAppSelector((state) => state.budget.goals)
  const transactions = useAppSelector((state) => state.transactions.items)
  const { data: exchangeData } = useGetExchangeRatesQuery("USD")
  const [editingGoal, setEditingGoal] = useState<BudgetGoal | null>(null)

  const baseCurrency = "USD"
  const rates = exchangeData?.conversion_rates || { USD: 1 }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this budget goal?")) {
      dispatch(deleteBudgetGoal(id))
    }
  }

  const calculateSpending = (category: string) => {
    return transactions
      .filter((t) => t.type === "expense" && t.category === category)
      .reduce((sum, t) => {
        const converted = convertCurrency(t.amount, t.currency, baseCurrency, rates)
        return sum + converted
      }, 0)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Budget Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {budgetGoals.length > 0 ? (
              budgetGoals.map((goal) => {
                const spent = calculateSpending(goal.category)
                const percentage = (spent / goal.amount) * 100
                const isOverBudget = percentage > 100

                return (
                  <div key={goal.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{goal.category}</h4>
                          {isOverBudget ? (
                            <AlertCircle className="h-4 w-4 text-destructive" />
                          ) : percentage > 80 ? (
                            <AlertCircle className="h-4 w-4 text-yellow-500" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(spent, baseCurrency)} of {formatCurrency(goal.amount, baseCurrency)} (
                          {goal.period})
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setEditingGoal(goal)}>
                          <span className="sr-only">Edit</span>
                          ✏️
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(goal.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Progress value={Math.min(percentage, 100)} className={isOverBudget ? "bg-destructive/20" : ""} />
                    <p
                      className={`text-xs ${
                        isOverBudget
                          ? "text-destructive"
                          : percentage > 80
                            ? "text-yellow-600"
                            : "text-muted-foreground"
                      }`}
                    >
                      {isOverBudget
                        ? `Over budget by ${formatCurrency(spent - goal.amount, baseCurrency)}`
                        : `${formatCurrency(goal.amount - spent, baseCurrency)} remaining`}
                    </p>
                  </div>
                )
              })
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                No budget goals set. Create one to start tracking your spending!
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {editingGoal && (
        <BudgetDialog goal={editingGoal} open={!!editingGoal} onOpenChange={(open) => !open && setEditingGoal(null)} />
      )}
    </>
  )
}
