"use client"

import { Button } from "@/components/ui/button"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { setFilter } from "@/lib/features/transactions/transactionsSlice"

export function TransactionFilters() {
  const dispatch = useAppDispatch()
  const filter = useAppSelector((state) => state.transactions.filter)

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant={filter === "all" ? "default" : "outline"} onClick={() => dispatch(setFilter("all"))} size="sm">
        All
      </Button>
      <Button
        variant={filter === "income" ? "default" : "outline"}
        onClick={() => dispatch(setFilter("income"))}
        size="sm"
      >
        Income
      </Button>
      <Button
        variant={filter === "expense" ? "default" : "outline"}
        onClick={() => dispatch(setFilter("expense"))}
        size="sm"
      >
        Expenses
      </Button>
    </div>
  )
}
