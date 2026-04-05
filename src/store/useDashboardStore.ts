import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Transaction, mockTransactions } from '../data/mockData';

export type Role = 'viewer' | 'admin';

interface DashboardState {
  transactions: Transaction[];
  role: Role;
  filters: { category: string; search: string };
  
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<{ category: string; search: string }>) => void;
  addTransaction: (transaction: Transaction) => void;
  removeTransaction: (id: string) => void;
  editTransaction: (id: string, updatedTransaction: Partial<Transaction>) => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: 'admin',
      filters: { category: 'all', search: '' },
      
      setRole: (role) => set({ role }),
      
      setFilters: (newFilters) => set((state) => ({ 
        filters: { ...state.filters, ...newFilters } 
      })),
      
      addTransaction: (transaction) => set((state) => ({ 
        transactions: [transaction, ...state.transactions] 
      })),
      
      removeTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      
      editTransaction: (id, updatedTransaction) => set((state) => ({
        transactions: state.transactions.map(t => t.id === id ? { ...t, ...updatedTransaction } : t)
      })),
    }),
    {
      name: 'dashboard-storage',
    }
  )
);
