import { useMemo } from 'react';
import { useDashboardStore } from '@/store/useDashboardStore';
import { AddTransactionModal } from './AddTransactionModal';
import { EditTransactionModal } from './EditTransactionModal';
import { TransactionFilters } from './TransactionFilters';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TransactionTable() {
  const { transactions, filters, role, removeTransaction } = useDashboardStore();

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      // Filter by search
      if (filters.search && !tx.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      // Filter by category
      if (filters.category !== 'all' && tx.category !== filters.category) {
        return false;
      }
      return true;
    });
  }, [transactions, filters]);

  const handleExportCSV = () => {
    if (filteredTransactions.length === 0) return;
    
    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(tx => 
        [
          new Date(tx.date).toLocaleDateString(),
          `"${tx.title.replace(/"/g, '""')}"`,
          tx.category,
          tx.type,
          tx.amount.toString(),
          tx.status
        ].join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'transactions_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Transactions</h2>
          <p className="text-sm text-muted-foreground">Manage and track your recent activity.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExportCSV} disabled={filteredTransactions.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <AddTransactionModal />
        </div>
      </div>

      <TransactionFilters />

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              {role === 'admin' && <TableHead className="w-[80px]"></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={role === 'admin' ? 6 : 5} className="h-48 text-center text-muted-foreground">
                  No transactions found {filters.search ? `for "${filters.search}"` : ''}.
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-medium">
                    {new Date(tx.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{tx.title}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-inset ring-secondary/20">
                      {tx.category}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      tx.status === 'Completed' 
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20'
                        : 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20'
                    }`}>
                      {tx.status}
                    </span>
                  </TableCell>
                  <TableCell className={`text-right font-medium ${tx.type === 'Income' ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                    {tx.type === 'Income' ? '+' : '-'}₹{tx.amount.toFixed(2)}
                  </TableCell>
                  {role === 'admin' && (
                    <TableCell className="text-right flex items-center justify-end gap-1">
                      <EditTransactionModal transaction={tx} />
                      <Button variant="ghost" size="icon" onClick={() => removeTransaction(tx.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
