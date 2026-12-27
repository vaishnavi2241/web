import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, HashRouter, Route, Routes, useLocation, Link } from 'react-router-dom';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F6F2] px-6 text-center text-[#142B35]">
          <h1 className="font-display text-2xl font-semibold">PROPVERSE</h1>
          <p className="mt-2 text-sm text-[#263B43]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-[#142B35] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
import { AuthProvider } from '@/context/AuthContext';
import { MarketplaceProvider } from '@/context/MarketplaceContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { PropertiesPage } from '@/pages/PropertiesPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { PostPropertyPage } from '@/pages/PostPropertyPage';
import { LoginPage, RegisterPage } from '@/pages/AuthPages';
import { DashboardPage } from '@/pages/DashboardPage';
import { AboutPage, ContactPage, HelpPage } from '@/pages/InfoPages';
import { PageGridSkeleton } from '@/components/property/PropertyCardSkeleton';

const PropertyDetailPage = lazy(() =>
  import('@/pages/PropertyDetailPage').then((m) => ({ default: m.PropertyDetailPage }))
);
const MapPage = lazy(() =>
  import('@/pages/MapPage').then((m) => ({ default: m.MapPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-[#142B35]">Page Not Found</h1>
      <p className="mt-2 text-sm text-[#263B43]/75">
        The page you are looking for does not exist on PROPVERSE.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-[#142B35] px-6 py-3 text-sm font-semibold text-white"
      >
        Return Home
      </Link>
    </div>
  );
}

const useHashRouting =
  import.meta.env.MODE === 'single' ||
  (typeof window !== 'undefined' && window.location.protocol === 'file:');

export function App() {
  const Router = useHashRouting ? HashRouter : BrowserRouter;
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <Router>
          <AuthProvider>
            <MarketplaceProvider>
              <ScrollToTop />
              <Layout>
                <Suspense fallback={<PageGridSkeleton />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/properties" element={<PropertiesPage />} />
                    <Route path="/property/:id" element={<PropertyDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:id" element={<ProjectDetailPage />} />
                    <Route path="/map" element={<MapPage />} />
                    <Route path="/post-property" element={<PostPropertyPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/dashboard" element={<DashboardPage initialTab="profile" />} />
                    <Route path="/saved-properties" element={<DashboardPage initialTab="saved" />} />
                    <Route path="/my-listings" element={<DashboardPage initialTab="listings" />} />
                    <Route path="/inquiries" element={<DashboardPage initialTab="inquiries" />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/help" element={<HelpPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </MarketplaceProvider>
          </AuthProvider>
        </Router>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}

export default App;
