import { useMemo } from 'react';
import { useDashboardStore } from '@/store/useDashboardStore';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export function Insights() {
  const transactions = useDashboardStore((state) => state.transactions);

  const insight = useMemo(() => {
    const expensesByCategory = transactions
      .filter((t) => t.type === 'Expense' && t.status === 'Completed')
      .reduce<Record<string, number>>((acc, tx) => {
        acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
        return acc;
      }, {});

    const maxCategory = Object.entries(expensesByCategory).reduce(
      (max, current) => (current[1] > max[1] ? current : max),
      ['', 0] as [string, number]
    );

    if (!maxCategory[0] || maxCategory[1] === 0) return null;

    return {
      category: maxCategory[0],
      amount: maxCategory[1]
    };
  }, [transactions]);

  if (!insight) return null;

  return (
    <Card className="bg-primary/5 border-primary/20 shadow-sm">
      <CardContent className="flex items-start gap-4 p-4 md:p-6">
        <div className="bg-primary/10 p-2 rounded-full">
          <Lightbulb className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Smart Insight</h3>
          <p className="text-sm text-muted-foreground mt-1 text-balance">
            You spent the most on <span className="font-medium text-foreground">{insight.category}</span> this month (₹{insight.amount.toFixed(2)}).
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
