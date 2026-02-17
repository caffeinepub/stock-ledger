import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import AppShell from './components/layout/AppShell';
import ItemsPage from './features/inventory/pages/ItemsPage';
import ItemDetailPage from './features/inventory/pages/ItemDetailPage';
import RecordSalePage from './features/transactions/pages/RecordSalePage';
import RecordAdjustmentPage from './features/transactions/pages/RecordAdjustmentPage';
import ReportsPage from './features/reports/pages/ReportsPage';

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ItemsPage,
});

const itemsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/items',
  component: ItemsPage,
});

const itemDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/items/$itemId',
  component: ItemDetailPage,
});

const recordSaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/record-sale',
  component: RecordSalePage,
});

const recordAdjustmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/record-adjustment',
  component: RecordAdjustmentPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports',
  component: ReportsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  itemsRoute,
  itemDetailRoute,
  recordSaleRoute,
  recordAdjustmentRoute,
  reportsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

