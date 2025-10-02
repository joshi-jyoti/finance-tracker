import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Transaction {
  id: string
  type: "income" | "expense"
  amount: number
  currency: string
  category: string
  description: string
  date: string
}

interface TransactionsState {
  items: Transaction[]
  filter: "all" | "income" | "expense"
}

const initialState: TransactionsState = {
  items: [
    {
      id: "1",
      type: "income",
      amount: 5000,
      currency: "USD",
      category: "Salary",
      description: "Monthly salary",
      date: new Date().toISOString().split("T")[0],
    },
    {
      id: "2",
      type: "expense",
      amount: 1200,
      currency: "USD",
      category: "Rent",
      description: "Monthly rent payment",
      date: new Date().toISOString().split("T")[0],
    },
    {
      id: "3",
      type: "expense",
      amount: 350,
      currency: "USD",
      category: "Food",
      description: "Groceries and dining",
      date: new Date().toISOString().split("T")[0],
    },
  ],
  filter: "all",
}

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.items.unshift(action.payload)
    },
    updateTransaction: (state, action: PayloadAction<Transaction>) => {
      const index = state.items.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    deleteTransaction: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload)
    },
    setFilter: (state, action: PayloadAction<"all" | "income" | "expense">) => {
      state.filter = action.payload
    },
  },
})

export const { addTransaction, updateTransaction, deleteTransaction, setFilter } = transactionsSlice.actions
export default transactionsSlice.reducer
