export const CATEGORIES = [
  "Housing", "Food & Dining", "Transport", "Entertainment",
  "Healthcare", "Shopping", "Utilities", "Salary", "Freelance", "Investment"
];

export const EXPENSE_CATEGORIES = [
  "Housing", "Food & Dining", "Transport", "Entertainment",
  "Healthcare", "Shopping", "Utilities"
];

export const INCOME_CATEGORIES = ["Salary", "Freelance", "Investment"];

export const mockTransactions = [
  { id: 1, date: "2025-01-03", description: "Monthly Rent", amount: 1200, category: "Housing", type: "expense" },
  { id: 2, date: "2025-01-05", description: "January Salary", amount: 4500, category: "Salary", type: "income" },
  { id: 3, date: "2025-01-07", description: "Grocery Store", amount: 85.50, category: "Food & Dining", type: "expense" },
  { id: 4, date: "2025-01-10", description: "Netflix Subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: 5, date: "2025-01-12", description: "Freelance Project", amount: 800, category: "Freelance", type: "income" },
  { id: 6, date: "2025-01-14", description: "Electricity Bill", amount: 95, category: "Utilities", type: "expense" },
  { id: 7, date: "2025-01-15", description: "Restaurant Dinner", amount: 62, category: "Food & Dining", type: "expense" },
  { id: 8, date: "2025-01-18", description: "Uber Ride", amount: 18.50, category: "Transport", type: "expense" },
  { id: 9, date: "2025-01-20", description: "Doctor Visit", amount: 150, category: "Healthcare", type: "expense" },
  { id: 10, date: "2025-01-22", description: "Amazon Shopping", amount: 240, category: "Shopping", type: "expense" },
  { id: 11, date: "2025-01-25", description: "Stock Dividend", amount: 320, category: "Investment", type: "income" },
  { id: 12, date: "2025-01-28", description: "Coffee Shop", amount: 28, category: "Food & Dining", type: "expense" },
  { id: 13, date: "2025-02-02", description: "Monthly Rent", amount: 1200, category: "Housing", type: "expense" },
  { id: 14, date: "2025-02-05", description: "February Salary", amount: 4500, category: "Salary", type: "income" },
  { id: 15, date: "2025-02-08", description: "Grocery Store", amount: 92, category: "Food & Dining", type: "expense" },
  { id: 16, date: "2025-02-10", description: "Gym Membership", amount: 45, category: "Healthcare", type: "expense" },
  { id: 17, date: "2025-02-12", description: "Freelance Project", amount: 1200, category: "Freelance", type: "income" },
  { id: 18, date: "2025-02-14", description: "Valentine Dinner", amount: 110, category: "Food & Dining", type: "expense" },
  { id: 19, date: "2025-02-17", description: "Gas & Fuel", amount: 55, category: "Transport", type: "expense" },
  { id: 20, date: "2025-02-20", description: "Internet Bill", amount: 60, category: "Utilities", type: "expense" },
  { id: 21, date: "2025-02-22", description: "Clothing Purchase", amount: 185, category: "Shopping", type: "expense" },
  { id: 22, date: "2025-02-25", description: "Movie Tickets", amount: 35, category: "Entertainment", type: "expense" },
  { id: 23, date: "2025-03-01", description: "Monthly Rent", amount: 1200, category: "Housing", type: "expense" },
  { id: 24, date: "2025-03-05", description: "March Salary", amount: 4500, category: "Salary", type: "income" },
  { id: 25, date: "2025-03-07", description: "Grocery Store", amount: 78, category: "Food & Dining", type: "expense" },
  { id: 26, date: "2025-03-10", description: "Investment Return", amount: 450, category: "Investment", type: "income" },
  { id: 27, date: "2025-03-13", description: "Bus Pass", amount: 40, category: "Transport", type: "expense" },
  { id: 28, date: "2025-03-15", description: "Pharmacy", amount: 42, category: "Healthcare", type: "expense" },
  { id: 29, date: "2025-03-18", description: "Concert Tickets", amount: 120, category: "Entertainment", type: "expense" },
  { id: 30, date: "2025-03-20", description: "Freelance Design", amount: 950, category: "Freelance", type: "income" },
  { id: 31, date: "2025-03-22", description: "Water Bill", amount: 35, category: "Utilities", type: "expense" },
  { id: 32, date: "2025-03-25", description: "Electronics", amount: 320, category: "Shopping", type: "expense" },
  { id: 33, date: "2025-03-28", description: "Lunch Meeting", amount: 45, category: "Food & Dining", type: "expense" },
  { id: 34, date: "2025-04-01", description: "Monthly Rent", amount: 1200, category: "Housing", type: "expense" },
  { id: 35, date: "2025-04-05", description: "April Salary", amount: 4800, category: "Salary", type: "income" },
  { id: 36, date: "2025-04-08", description: "Grocery Store", amount: 105, category: "Food & Dining", type: "expense" },
  { id: 37, date: "2025-04-12", description: "Freelance Consulting", amount: 1500, category: "Freelance", type: "income" },
  { id: 38, date: "2025-04-15", description: "Taxi", amount: 32, category: "Transport", type: "expense" },
  { id: 39, date: "2025-04-18", description: "Dentist", amount: 200, category: "Healthcare", type: "expense" },
  { id: 40, date: "2025-04-20", description: "Spotify + Netflix", amount: 26, category: "Entertainment", type: "expense" },
];

export const monthlyBalanceData = [
  { month: "Jan", income: 5620, expenses: 2195.99, balance: 3424.01 },
  { month: "Feb", income: 5700, expenses: 1782, balance: 3918 },
  { month: "Mar", income: 5900, expenses: 1880, balance: 4020 },
  { month: "Apr", income: 6300, expenses: 1563, balance: 4737 },
  { month: "May", income: 5800, expenses: 2100, balance: 3700 },
  { month: "Jun", income: 6100, expenses: 1950, balance: 4150 },
];

export const categoryColors = {
  "Housing": "#3b82f6",
  "Food & Dining": "#f59e0b",
  "Transport": "#10b981",
  "Entertainment": "#8b5cf6",
  "Healthcare": "#ef4444",
  "Shopping": "#f97316",
  "Utilities": "#06b6d4",
  "Salary": "#22c55e",
  "Freelance": "#a855f7",
  "Investment": "#14b8a6",
};