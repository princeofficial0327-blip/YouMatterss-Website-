import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { PageTransitionProvider } from './components/PageTransitionOverlay';
import { MenuProvider, useMenu } from './context/MenuContext';
import { LanguageProvider } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { InitialLoader } from './components/InitialLoader';
import { MobileMenu } from './components/MobileMenu';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { StudiosPage } from './pages/StudiosPage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { fetchDiscountSettings } from './config/discountConfig';

function AppRoutes() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { closeMenu } = useMenu();
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize and synchronize discount configuration from server database on mount
  useEffect(() => {
    fetchDiscountSettings();
  }, []);

  // Handle hash redirection if user navigated via legacy hash anchor
  useEffect(() => {
    if (window.location.hash) {
      const cleanHash = window.location.hash.replace('#', '');
      const validRoutes = ['story', 'expertise', 'studios', 'work', 'about', 'journal', 'feedback', 'pricing', 'contact'];
      if (validRoutes.includes(cleanHash)) {
        navigate(`/${cleanHash}`, { replace: true });
      }
    }
  }, [navigate]);

  // Scroll to top on route change and close menu
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMobileMenuOpen(false);
    closeMenu();
  }, [location.pathname, closeMenu]);

  return (
    <>
      {/* Reusable Full-screen Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Distinct Dedicated Routes */}
      <Routes>
        <Route
          path="/"
          element={<HomePage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/story"
          element={<StoryPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/expertise"
          element={<ExpertisePage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/studios"
          element={<StudiosPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/work"
          element={<WorkPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/work/:projectId"
          element={<WorkPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/about"
          element={<AboutPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/journal"
          element={<JournalPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/feedback"
          element={<FeedbackPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/pricing"
          element={<PricingPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/contact"
          element={<ContactPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        <Route
          path="/checkout"
          element={<CheckoutPage onOpenMenu={() => setMobileMenuOpen(true)} />}
        />
        {/* Secure Owner/Admin CMS Portal */}
        <Route path="/admin" element={<AdminPortalPage />} />
        <Route path="/admin/*" element={<AdminPortalPage />} />

        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  const [hasLoaded, setHasLoaded] = useState(false);

  return (
    <BrowserRouter>
      {/* Initial Page Loading Animation: YOUMATTERS + WHERE LUXURY MEETS PERFORMANCE */}
      {!hasLoaded && <InitialLoader onComplete={() => setHasLoaded(true)} />}

      <LanguageProvider>
        <CurrencyProvider>
          <MenuProvider>
            {/* Critical 3D Page Transition System Provider */}
            <PageTransitionProvider>
              <AppRoutes />
            </PageTransitionProvider>
          </MenuProvider>
        </CurrencyProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
