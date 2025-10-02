"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { addBudgetGoal, updateBudgetGoal } from "@/lib/features/budget/budgetSlice"
import type { BudgetGoal } from "@/lib/features/budget/budgetSlice"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BudgetDialogProps {
  goal?: BudgetGoal | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BudgetDialog({ goal, open, onOpenChange }: BudgetDialogProps) {
  const dispatch = useAppDispatch()
  const categories = useAppSelector((state) => state.categories.items).filter((c) => c.type === "expense")

  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    period: "monthly" as "monthly" | "yearly",
  })

  useEffect(() => {
    if (goal) {
      setFormData({
        category: goal.category,
        amount: goal.amount.toString(),
        period: goal.period,
      })
    } else {
      setFormData({
        category: "",
        amount: "",
        period: "monthly",
      })
    }
  }, [goal])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const budgetGoal: BudgetGoal = {
      id: goal?.id || Date.now().toString(),
      category: formData.category,
      amount: Number.parseFloat(formData.amount),
      period: formData.period,
    }

    if (goal) {
      dispatch(updateBudgetGoal(budgetGoal))
    } else {
      dispatch(addBudgetGoal(budgetGoal))
    }

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{goal ? "Edit Budget Goal" : "Add Budget Goal"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
              required
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Budget Amount (USD)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="period">Period</Label>
            <Select
              value={formData.period}
              onValueChange={(value: "monthly" | "yearly") => setFormData({ ...formData, period: value })}
            >
              <SelectTrigger id="period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{goal ? "Update" : "Add"} Goal</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
