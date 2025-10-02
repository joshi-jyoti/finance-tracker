"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { deleteTransaction } from "@/lib/features/transactions/transactionsSlice"
import { formatCurrency } from "@/lib/utils/currency"
import { Pencil, Trash2, TrendingUp, TrendingDown } from "lucide-react"
import { useState } from "react"
import { TransactionDialog } from "./transaction-dialog"
import type { Transaction } from "@/lib/features/transactions/transactionsSlice"

export function TransactionList() {
  const dispatch = useAppDispatch()
  const transactions = useAppSelector((state) => state.transactions.items)
  const filter = useAppSelector((state) => state.transactions.filter)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const filteredTransactions = transactions.filter((t) => {
    if (filter === "all") return true
    return t.type === filter
  })

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      dispatch(deleteTransaction(id))
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex flex-1 items-center gap-4 min-w-0">
                    <div
                      className={`rounded-full p-2 ${
                        transaction.type === "income"
                          ? "bg-primary/10 text-primary"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="font-medium leading-none truncate max-w-[150px] sm:max-w-none">{transaction.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {transaction.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 justify-end sm:justify-normal mt-2 sm:mt-0">
                    <span
                      className={`text-lg font-bold ${
                        transaction.type === "income" ? "text-primary" : "text-destructive"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount, transaction.currency)}
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => setEditingTransaction(transaction)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(transaction.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-muted-foreground">No transactions found</div>
            )}
          </div>
        </CardContent>
      </Card>

      {editingTransaction && (
        <TransactionDialog
          transaction={editingTransaction}
          open={!!editingTransaction}
          onOpenChange={(open) => !open && setEditingTransaction(null)}
        />
      )}
    </>
  )
}
