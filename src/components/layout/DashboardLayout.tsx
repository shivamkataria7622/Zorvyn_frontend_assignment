import { useState } from 'react';
import { useTheme } from 'next-themes';
import { 
  LayoutDashboard, 
  Menu, 
  Moon, 
  Sun, 
  UserCircle,
  CreditCard,
  PieChart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDashboardStore } from '@/store/useDashboardStore';

const NavLinks = () => (
  <>
    <div className="space-y-1">
      <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary transition-colors">
        <LayoutDashboard className="h-5 w-5" />
        <span className="font-medium">Overview</span>
      </a>
      <a href="#transactions" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
        <CreditCard className="h-5 w-5" />
        <span className="font-medium">Transactions</span>
      </a>
      <a href="#insights" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
        <PieChart className="h-5 w-5" />
        <span className="font-medium">Insights</span>
      </a>
    </div>
  </>
);

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { setTheme, theme } = useTheme();
  const { role, setRole } = useDashboardStore();

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Topbar */}
      <div className="flex h-16 items-center justify-between border-b bg-card px-4 md:hidden sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
          <span className="font-bold text-lg tracking-tight">FinDash</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-card transition-transform duration-200 ease-in-out md:sticky md:top-0 md:h-screen md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex h-16 items-center px-6 border-b">
            <span className="font-bold text-xl tracking-tight text-primary">FinDash</span>
            <Button variant="ghost" size="icon" className="md:hidden ml-auto" onClick={() => setSidebarOpen(false)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="px-4 py-6 flex flex-col justify-between h-[calc(100vh-4rem)]">
            <nav className="space-y-6">
              <NavLinks />
            </nav>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Demo Mode</span>
              </div>
              <div className="flex gap-1 bg-muted p-1 rounded-lg">
                <Button 
                  variant={role === 'admin' ? 'secondary' : 'ghost'} 
                  size="sm"
                  className={`flex-1 text-xs ${role === 'admin' ? 'bg-background shadow-sm' : ''}`}
                  onClick={() => setRole('admin')}
                >
                  Admin
                </Button>
                <Button 
                  variant={role === 'viewer' ? 'secondary' : 'ghost'} 
                  size="sm"
                  className={`flex-1 text-xs ${role === 'viewer' ? 'bg-background shadow-sm' : ''}`}
                  onClick={() => setRole('viewer')}
                >
                  Viewer
                </Button>
              </div>

              <div className="flex items-center justify-between border-t pt-4 mt-4">
                <div className="flex items-center gap-2">
                  <UserCircle className="h-8 w-8 text-muted-foreground" />
                  <div className="flex flex-col items-start text-sm">
                    <span className="font-medium">Demo User</span>
                    <span className="text-xs text-muted-foreground capitalize">{role}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={toggleTheme} title="Toggle Theme">
                  {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content Space */}
        <main className="flex-1 flex flex-col w-full overflow-hidden">
          <div className="flex-1 overflow-auto p-4 md:p-8 space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
