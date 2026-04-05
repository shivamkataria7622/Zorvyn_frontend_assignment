export type TransactionType = 'Income' | 'Expense';
export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string; // ISO format
  status: TransactionStatus;
}

// Generate realistic dates over the last 30 days
const today = new Date();
const subtractDays = (days: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

export const mockTransactions: Transaction[] = [
  {
    id: "tx-2026-001",
    title: "Salary - Tech Corp",
    amount: 3200.00,
    category: "Income",
    type: "Income",
    date: subtractDays(2),
    status: "Completed",
  },
  {
    id: "tx-2026-002",
    title: "Swiggy Dinner",
    amount: 22.50,
    category: "Food",
    type: "Expense",
    date: subtractDays(2),
    status: "Completed",
  },
  {
    id: "tx-2026-003",
    title: "Netflix Subscription",
    amount: 15.99,
    category: "Entertainment",
    type: "Expense",
    date: subtractDays(4),
    status: "Completed",
  },
  {
    id: "tx-2026-004",
    title: "Uber to Airport",
    amount: 45.20,
    category: "Transport",
    type: "Expense",
    date: subtractDays(5),
    status: "Completed",
  },
  {
    id: "tx-2026-005",
    title: "Starbucks Coffee",
    amount: 4.85,
    category: "Food",
    type: "Expense",
    date: subtractDays(5),
    status: "Completed",
  },
  {
    id: "tx-2026-006",
    title: "Local Convenience Store",
    amount: 14.02,
    category: "Miscellaneous",
    type: "Expense",
    date: subtractDays(7),
    status: "Completed",
  },
  {
    id: "tx-2026-007",
    title: "Freelance Project - Web Design",
    amount: 850.00,
    category: "Income",
    type: "Income",
    date: subtractDays(9),
    status: "Completed",
  },
  {
    id: "tx-2026-008",
    title: "Amazon - Office Supplies",
    amount: 112.43,
    category: "Shopping",
    type: "Expense",
    date: subtractDays(11),
    status: "Completed",
  },
  {
    id: "tx-2026-009",
    title: "Gym Membership",
    amount: 55.00,
    category: "Health",
    type: "Expense",
    date: subtractDays(14),
    status: "Completed",
  },
  {
    id: "tx-2026-010",
    title: "Electric Bill",
    amount: 89.20,
    category: "Utilities",
    type: "Expense",
    date: subtractDays(16),
    status: "Completed",
  },
  {
    id: "tx-2026-011",
    title: "Grocery Store - Whole Foods",
    amount: 142.30,
    category: "Food",
    type: "Expense",
    date: subtractDays(18),
    status: "Completed",
  },
  {
    id: "tx-2026-012",
    title: "Gas Station",
    amount: 43.10,
    category: "Transport",
    type: "Expense",
    date: subtractDays(20),
    status: "Completed",
  },
  {
    id: "tx-2026-013",
    title: "Spotify Subscription",
    amount: 10.99,
    category: "Entertainment",
    type: "Expense",
    date: subtractDays(22),
    status: "Completed",
  },
  {
    id: "tx-2026-014",
    title: "Dentist Appointment",
    amount: 150.00,
    category: "Health",
    type: "Expense",
    date: subtractDays(25),
    status: "Completed",
  },
  {
    id: "tx-2026-015",
    title: "Uber - Late Night",
    amount: 18.45,
    category: "Transport",
    type: "Expense",
    date: subtractDays(26),
    status: "Completed",
  },
  {
    id: "tx-2026-016",
    title: "Restaurant - Date Night",
    amount: 85.00,
    category: "Food",
    type: "Expense",
    date: subtractDays(28),
    status: "Completed",
  },
  {
    id: "tx-2026-017",
    title: "Vending Machine",
    amount: 2.75,
    category: "Miscellaneous",
    type: "Expense",
    date: subtractDays(29),
    status: "Completed",
  },
  {
    id: "tx-2026-018",
    title: "Pending Transfer - Savings",
    amount: 500.00,
    category: "Transfers",
    type: "Expense",
    date: subtractDays(1),
    status: "Pending",
  }
];
