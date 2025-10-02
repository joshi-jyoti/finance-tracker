import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface BudgetGoal {
  id: string
  category: string
  amount: number
  period: "monthly" | "yearly"
}

interface BudgetState {
  goals: BudgetGoal[]
}

const initialState: BudgetState = {
  goals: [
    { id: "1", category: "Food", amount: 500, period: "monthly" },
    { id: "2", category: "Entertainment", amount: 200, period: "monthly" },
    { id: "3", category: "Transportation", amount: 300, period: "monthly" },
  ],
}

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    addBudgetGoal: (state, action: PayloadAction<BudgetGoal>) => {
      state.goals.push(action.payload)
    },
    updateBudgetGoal: (state, action: PayloadAction<BudgetGoal>) => {
      const index = state.goals.findIndex((g) => g.id === action.payload.id)
      if (index !== -1) {
        state.goals[index] = action.payload
      }
    },
    deleteBudgetGoal: (state, action: PayloadAction<string>) => {
      state.goals = state.goals.filter((g) => g.id !== action.payload)
    },
  },
})

export const { addBudgetGoal, updateBudgetGoal, deleteBudgetGoal } = budgetSlice.actions
export default budgetSlice.reducer
