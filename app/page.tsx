"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { SpendingChart } from "@/components/dashboard/spending-chart"
import { IncomeChart } from "@/components/dashboard/income-chart"
import { TransactionList } from "@/components/transactions/transaction-list"
import { TransactionFilters } from "@/components/transactions/transaction-filters"
import { TransactionDialog } from "@/components/transactions/transaction-dialog"
import { BudgetGoals } from "@/components/budget/budget-goals"
import { BudgetDialog } from "@/components/budget/budget-dialog"
import { SpendingInsights } from "@/components/budget/spending-insights"
import { CurrencyConverter } from "@/components/currency/currency-converter"
import { Plus, Wallet } from "lucide-react"

export default function FinanceTracker() {
  const [transactionDialogOpen, setTransactionDialogOpen] = useState(false)
  const [budgetDialogOpen, setBudgetDialogOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h1 className="text-lg sm:text-xl font-bold">Finance Tracker</h1>
          </div>
          <Button onClick={() => setTransactionDialogOpen(true)} size="sm" className="sm:size-default">
            <Plus className="mr-0 sm:mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Add Transaction</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <Tabs defaultValue="dashboard" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-auto">
            <TabsTrigger value="dashboard" className="text-xs sm:text-sm">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="transactions" className="text-xs sm:text-sm">
              Transactions
            </TabsTrigger>
            <TabsTrigger value="budget" className="text-xs sm:text-sm">
              Budget
            </TabsTrigger>
            <TabsTrigger value="converter" className="text-xs sm:text-sm">
              Converter
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-4 sm:space-y-6">
            <SummaryCards />
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
              <SpendingChart />
              <IncomeChart />
            </div>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4 sm:space-y-6">
            <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl sm:text-2xl font-bold">Transactions</h2>
              <TransactionFilters />
            </div>
            <TransactionList />
          </TabsContent>

          <TabsContent value="budget" className="space-y-4 sm:space-y-6">
            <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl sm:text-2xl font-bold">Budget Management</h2>
              <Button onClick={() => setBudgetDialogOpen(true)} size="sm" className="sm:size-default w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Add Budget Goal
              </Button>
            </div>
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
              <BudgetGoals />
              <SpendingInsights />
            </div>
          </TabsContent>

          <TabsContent value="converter" className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold">Currency Converter</h2>
            <div className="mx-auto max-w-2xl">
              <CurrencyConverter />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <TransactionDialog open={transactionDialogOpen} onOpenChange={setTransactionDialogOpen} />
      <BudgetDialog open={budgetDialogOpen} onOpenChange={setBudgetDialogOpen} />
    </div>
  )
}
