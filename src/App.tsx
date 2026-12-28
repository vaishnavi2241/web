import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, Link } from 'react-router-dom';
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
import { SavedPropertiesPage } from '@/pages/SavedPropertiesPage';
import { AboutPage, ContactPage, HelpPage } from '@/pages/InfoPages';
import { PageGridSkeleton } from '@/components/property/PropertyCardSkeleton';

const PropertyDetailPage = lazy(() =>
  import('@/pages/PropertyDetailPage').then((m) => ({ default: m.PropertyDetailPage }))
);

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
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--pv-page)] px-6 text-center text-[var(--pv-text)]">
          <h1 className="text-[24px] font-semibold">PROPVERSE</h1>
          <p className="mt-2 text-[15px] text-[var(--pv-muted)]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 h-10 rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[680px] px-4 py-20 text-center">
      <h1 className="text-[24px] font-semibold text-[var(--pv-text)]">Page not found</h1>
      <p className="mt-2 text-[15px] text-[var(--pv-muted)]">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex h-10 items-center rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
      >
        Return home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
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
                    <Route path="/post-property" element={<PostPropertyPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/saved-properties" element={<SavedPropertiesPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/help" element={<HelpPage />} />

                    {/* Redirect removed routes */}
                    <Route path="/map" element={<Navigate to="/properties" replace />} />
                    <Route path="/dashboard" element={<Navigate to="/" replace />} />
                    <Route path="/my-listings" element={<Navigate to="/properties" replace />} />
                    <Route path="/inquiries" element={<Navigate to="/" replace />} />

                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </MarketplaceProvider>
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}

export default App;
