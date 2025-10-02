<h1 align="center">Personal Finance Tracker</h1>

<p align="center">
  A modern, fully-featured personal finance management application built with Next.js 14, Redux Toolkit, and TypeScript.<br>
  Track your income, expenses, set budget goals, and convert currencies in real-time with a beautiful, responsive interface.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript">
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux_Toolkit-2.9-purple?style=flat-square&logo=redux">
  <img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-4.1-38bdf8?style=flat-square&logo=tailwindcss">
</p>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Build for Production](#build-for-production)
- [How It Works](#how-it-works)
  - [Architecture Overview](#architecture-overview)
  - [State Management](#state-management-with-redux-toolkit)
  - [Currency Conversion API](#currency-conversion-api)
  - [RTK Query Integration](#rtk-query-integration)
  - [Responsive Design](#responsive-design)
- [Benefits](#benefits)
  - [For Users](#for-users)
  - [For Developers](#for-developers)
  - [Technical Benefits](#technical-benefits)
- [Docker Deployment](#docker-deployment)
  - [Using Docker](#using-docker)
  - [Using Docker Compose](#using-docker-compose)
  - [Environment Variables in Docker](#environment-variables-in-docker)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)
- [Acknowledgments](#acknowledgments)

---

## 🚀 Features

### Dashboard
- **Financial Summary**: Real-time overview of total income, expenses, and savings
- **Interactive Charts**: Visualize spending habits by category and income sources
- **Spending Insights**: AI-powered suggestions based on your spending patterns
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices

### Transaction Management
- **Add/Edit/Delete**: Full CRUD operations for transactions
- **Categorization**: Organize transactions by categories (Food, Rent, Entertainment, etc.)
- **Multi-Currency Support**: Record transactions in different currencies
- **Filtering**: Filter transactions by type (income/expense) and date
- **Real-time Updates**: Instant UI updates using Redux Toolkit

### Budget Goals
- **Set Budget Limits**: Define monthly or yearly budget goals per category
- **Progress Tracking**: Visual progress bars showing budget utilization
- **Alerts**: Get notified when approaching or exceeding budget limits
- **Category-based**: Separate budgets for different spending categories

### Currency Converter
- **Real-time Exchange Rates**: Live currency conversion using ExchangeRate-API
- **160+ Currencies**: Support for all major world currencies
- **Popular Currencies**: Quick access to commonly used currencies (USD, EUR, GBP, etc.)
- **Instant Conversion**: Real-time calculation as you type

### Additional Features
- **State Management**: Robust state management with Redux Toolkit
- **Type Safety**: Full TypeScript support for better developer experience
- **Modern UI**: Beautiful interface using shadcn/ui components
- **Dark Mode Ready**: Prepared for dark mode implementation
- **Responsive Design**: Mobile-first design that works on all devices

---

## 🛠 Tech Stack

- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript 5.9
- **State Management**: Redux Toolkit 2.9 with RTK Query
- **Styling**: TailwindCSS 4.1 with shadcn/ui components
- **Charts**: Recharts 3.2
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

---

## 🏁 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun package manager
- ExchangeRate-API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd finance-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```
   
   Add your ExchangeRate-API key:
   ```env
   EXCHANGE_RATE_API_KEY=your_actual_api_key_here
   ```
   
   Get your free API key from [ExchangeRate-API](https://www.exchangerate-api.com/)

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## 🧩 How It Works

### Architecture Overview

The application follows a modern React architecture with clear separation of concerns:

```text
finance-tracker/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── exchange-rates/       # Currency conversion endpoint
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Main application page
├── components/                   # React components
│   ├── dashboard/                # Dashboard widgets
│   ├── transactions/             # Transaction management
│   ├── budget/                   # Budget tracking
│   ├── currency/                 # Currency converter
│   └── ui/                       # Reusable UI components (shadcn/ui)
├── lib/                          # Core logic
│   ├── features/                 # Redux slices
│   │   ├── transactions/         # Transaction state management
│   │   ├── categories/           # Category management
│   │   └── budget/               # Budget goals state
│   ├── services/                 # API services
│   │   └── exchangeRateApi.ts    # RTK Query API
│   ├── utils/                    # Utility functions
│   ├── store.ts                  # Redux store configuration
│   └── hooks.ts                  # Custom React hooks
└── .env.local                    # Environment variables
```

### State Management with Redux Toolkit

The application uses Redux Toolkit for predictable state management:

#### Transactions Slice
```typescript
// Manages all financial transactions
interface Transaction {
  id: string
  type: "income" | "expense"
  amount: number
  currency: string
  category: string
  description: string
  date: string
}

// Actions: addTransaction, updateTransaction, deleteTransaction, setFilter
```

**Math Logic**:
- **Total Income**: Sum of all transactions where `type === "income"`
- **Total Expenses**: Sum of all transactions where `type === "expense"`
- **Savings**: `Total Income - Total Expenses`
- **Category Spending**: Group expenses by category and sum amounts

#### Budget Slice
```typescript
// Manages budget goals and tracking
interface BudgetGoal {
  id: string
  category: string
  amount: number
  period: "monthly" | "yearly"
}

// Actions: addBudgetGoal, updateBudgetGoal, deleteBudgetGoal
```

**Budget Calculation**:
- **Spent Amount**: Sum of expenses in category for current period
- **Progress**: `(Spent / Budget) * 100`
- **Remaining**: `Budget - Spent`
- **Status**: 
  - Green: < 70% spent
  - Yellow: 70-90% spent
  - Red: > 90% spent

### Currency Conversion API

The currency converter uses a secure server-side API route to protect your API key:

#### Flow:
1. **Client Request**: User selects currencies and enters amount
2. **Internal API**: Request goes to `/api/exchange-rates/[currency]`
3. **External API**: Server fetches rates from ExchangeRate-API
4. **Caching**: Response cached for 1 hour to reduce API calls
5. **Conversion**: Client calculates: `amount * rate`

#### API Route (`app/api/exchange-rates/[currency]/route.ts`)
```typescript
// Securely fetches exchange rates from ExchangeRate-API
GET /api/exchange-rates/USD
Response: {
  base_code: "USD",
  conversion_rates: {
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149.50,
    // ... 160+ currencies
  }
}
```

**Conversion Formula**:
```text
Converted Amount = Input Amount × Exchange Rate

Example:
100 USD to EUR = 100 × 0.92 = 92 EUR
```

### RTK Query Integration

RTK Query handles API calls with automatic caching and refetching:

```typescript
// Automatically manages loading, error, and success states
const { data, isLoading, error } = useGetExchangeRatesQuery('USD')

// Features:
// - Automatic caching (1 hour)
// - Request deduplication
// - Optimistic updates
// - Error handling
```

### Responsive Design

The application uses TailwindCSS with mobile-first approach:

- **Mobile (< 640px)**: Single column layout, stacked cards
- **Tablet (640px - 1024px)**: Two-column grid for charts
- **Desktop (> 1024px)**: Full multi-column layout with sidebar

Key responsive patterns:
```tsx
// Responsive grid
<div className="grid gap-6 lg:grid-cols-2">

// Responsive flex
<div className="flex flex-col gap-4 sm:flex-row">

// Responsive tabs
<TabsList className="grid w-full grid-cols-4 lg:w-auto">
```

---

## 🎯 Benefits

### For Users
- **Financial Clarity**: Clear overview of income, expenses, and savings
- **Budget Control**: Set and track budget goals to avoid overspending
- **Multi-Currency**: Handle international transactions with ease
- **Insights**: Get actionable insights on spending patterns
- **Accessibility**: Use on any device - phone, tablet, or desktop

### For Developers
- **Type Safety**: Full TypeScript support catches errors at compile time
- **Maintainable**: Clear architecture with separation of concerns
- **Scalable**: Redux Toolkit makes it easy to add new features
- **Modern Stack**: Built with latest Next.js 14 and React best practices
- **Developer Experience**: Hot reload, TypeScript, and excellent tooling

### Technical Benefits
- **Performance**: Server-side rendering and automatic code splitting
- **SEO Ready**: Next.js App Router with metadata support
- **Secure**: API keys protected on server-side
- **Cached**: Smart caching reduces API calls and improves speed
- **Tested**: Built with production-ready patterns

---

## 🐳 Docker Deployment

### Using Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS base
   # ...existing code...
   CMD ["node", "server.js"]
   ```

2. **Create .dockerignore**
   ```
   node_modules
   .next
   .git
   .env.local
   npm-debug.log
   README.md
   .DS_Store
   ```

3. **Update next.config.mjs**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'standalone',
   }
   export default nextConfig
   ```

4. **Build Docker image**
   ```bash
   docker build -t finance-tracker .
   ```

5. **Run Docker container**
   ```bash
   docker run -p 3000:3000 \
     -e EXCHANGE_RATE_API_KEY=your_api_key_here \
     finance-tracker
   ```

### Using Docker Compose

1. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     finance-tracker:
       build: .
       ports:
         - "3000:3000"
       environment:
         - EXCHANGE_RATE_API_KEY=${EXCHANGE_RATE_API_KEY}
       restart: unless-stopped
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

### Environment Variables in Docker

Pass environment variables using:
- `-e` flag: `docker run -e EXCHANGE_RATE_API_KEY=key`
- `.env` file: `docker run --env-file .env`
- Docker Compose: Define in `docker-compose.yml`

---

## 📚 API Reference

### ExchangeRate-API

**Endpoint**: `https://v6.exchangerate-api.com/v6/{api_key}/latest/{base_currency}`

**Example Request**:
```bash
curl https://v6.exchangerate-api.com/v6/YOUR_API_KEY/latest/USD
```

**Example Response**:
```json
{
  "result": "success",
  "documentation": "https://www.exchangerate-api.com/docs",
  "terms_of_use": "https://www.exchangerate-api.com/terms",
  "time_last_update_unix": 1704067200,
  "time_last_update_utc": "Mon, 01 Jan 2024 00:00:00 +0000",
  "time_next_update_unix": 1704153600,
  "time_next_update_utc": "Tue, 02 Jan 2024 00:00:00 +0000",
  "base_code": "USD",
  "conversion_rates": {
    "USD": 1,
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.50,
    "AUD": 1.48,
    "CAD": 1.34,
    "CHF": 0.85,
    "CNY": 7.24,
    "INR": 83.12
  }
}
```

**Rate Limits**:
- Free tier: 1,500 requests/month
- Pro tier: 100,000+ requests/month

---





## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Redux Toolkit](https://redux-toolkit.js.org/) - State Management
- [shadcn/ui](https://ui.shadcn.com/) - UI Components
- [ExchangeRate-API](https://www.exchangerate-api.com/) - Currency Data
- [Recharts](https://recharts.org/) - Charting Library
- [TailwindCSS](https://tailwindcss.com/) - Styling

---

