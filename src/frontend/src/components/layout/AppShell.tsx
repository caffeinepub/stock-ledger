import { Link, useLocation } from '@tanstack/react-router';
import { Package, FileText, TrendingUp, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiCaffeine } from 'react-icons/si';

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === '/' || path === '/items') {
      return currentPath === '/' || currentPath === '/items' || currentPath.startsWith('/items/');
    }
    return currentPath.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="app-header border-b border-border bg-card no-print sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <Package className="h-6 w-6" />
              <span>Stock Ledger</span>
            </Link>
            <nav className="flex items-center gap-1">
              <Button
                variant={isActive('/items') ? 'secondary' : 'ghost'}
                size="sm"
                asChild
              >
                <Link to="/items">
                  <Package className="h-4 w-4 mr-2" />
                  Items
                </Link>
              </Button>
              <Button
                variant={isActive('/record-sale') ? 'secondary' : 'ghost'}
                size="sm"
                asChild
              >
                <Link to="/record-sale">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Record Sale
                </Link>
              </Button>
              <Button
                variant={isActive('/record-adjustment') ? 'secondary' : 'ghost'}
                size="sm"
                asChild
              >
                <Link to="/record-adjustment">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Adjust Stock
                </Link>
              </Button>
              <Button
                variant={isActive('/reports') ? 'secondary' : 'ghost'}
                size="sm"
                asChild
              >
                <Link to="/reports">
                  <FileText className="h-4 w-4 mr-2" />
                  Reports
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>

      <footer className="border-t border-border bg-card py-6 no-print">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Stock Ledger. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <SiCaffeine className="h-4 w-4 text-foreground" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'stock-ledger'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

