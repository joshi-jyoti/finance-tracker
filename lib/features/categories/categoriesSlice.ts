import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Category {
  id: string
  name: string
  type: "income" | "expense"
  color: string
}

interface CategoriesState {
  items: Category[]
}

const initialState: CategoriesState = {
  items: [
    { id: "1", name: "Salary", type: "income", color: "#10b981" },
    { id: "2", name: "Freelance", type: "income", color: "#059669" },
    { id: "3", name: "Rent", type: "expense", color: "#ea580c" },
    { id: "4", name: "Food", type: "expense", color: "#d97706" },
    { id: "5", name: "Entertainment", type: "expense", color: "#8b5cf6" },
    { id: "6", name: "Transportation", type: "expense", color: "#3b82f6" },
    { id: "7", name: "Utilities", type: "expense", color: "#ef4444" },
    { id: "8", name: "Healthcare", type: "expense", color: "#ec4899" },
  ],
}

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: (state, action: PayloadAction<Category>) => {
      state.items.push(action.payload)
    },
  },
})

export const { addCategory } = categoriesSlice.actions
export default categoriesSlice.reducer
