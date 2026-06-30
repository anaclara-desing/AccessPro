import { Outlet, useLocation } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';
import { PageBreadcrumbs } from './PageBreadcrumbs';

export function RootLayout() {
  const location = useLocation();
  const showBreadcrumbs = location.pathname !== '/';

  return (
    <AccessibilityProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            {showBreadcrumbs && <PageBreadcrumbs />}
          </div>
          <div className="page-transition">
            <Outlet />
          </div>
        </main>
        <Footer />
        <AccessibilityToolbar />
      </div>
    </AccessibilityProvider>
  );
}
