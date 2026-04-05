import { DashboardLayout } from './components/layout/DashboardLayout'
import { SummaryCards } from './components/dashboard/SummaryCards'
import { Charts } from './components/dashboard/Charts'
import { Insights } from './components/dashboard/Insights'
import { TransactionTable } from './components/transactions/TransactionTable'

function App() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground">
            Here's a snapshot of your finances over the last 30 days.
          </p>
        </div>
        
        <SummaryCards />
        
        <div id="insights">
          <Insights />
        </div>

        <Charts />

        <div id="transactions" className="pt-6">
          <TransactionTable />
        </div>
      </div>
    </DashboardLayout>
  )
}

export default App


