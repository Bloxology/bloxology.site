
import React from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WalletProvider } from '@/contexts/WalletContext.jsx';
import { BaseAuthProvider } from '@/contexts/BaseAuthContext.jsx';
import { wagmiConfig } from '@/lib/wagmiConfig.js';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import AnalyticsTracker from '@/components/AnalyticsTracker.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import Seo from '@/components/Seo.jsx';
import { SITE_URL } from '@/lib/guides.js';

const queryClient = new QueryClient();

// Pages
import HomePage from '@/pages/HomePage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import DashboardPage from '@/pages/DashboardPage.jsx';
import SwapPage from '@/pages/SwapPage.jsx';
import LiquidityPage from '@/pages/LiquidityPage.jsx';
import LockPage from '@/pages/LockPage.jsx';
import TransactionDetailsPage from '@/pages/TransactionDetailsPage.jsx';
import SettingsPage from '@/pages/SettingsPage.jsx';
import HelpPage from '@/pages/HelpPage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import PaymentsPage from '@/pages/PaymentsPage.jsx';
import DebugTokensPage from '@/pages/DebugTokensPage.jsx';
import BusinessPaymentsPage from '@/pages/BusinessPaymentsPage.jsx';
import BaseMainnetSwapGuidePage from '@/pages/BaseMainnetSwapGuidePage.jsx';
import GuidesIndexPage from '@/pages/GuidesIndexPage.jsx';
import PartnershipsPage from '@/pages/PartnershipsPage.jsx';
import QuestsPage from '@/pages/QuestsPage.jsx';
import BlogPage from '@/pages/BlogPage.jsx';
import DocumentationPage from '@/pages/DocumentationPage.jsx';
import UnderstandingTokenSwapsLiquidityPage from '@/pages/UnderstandingTokenSwapsLiquidityPage.jsx';

const PUBLIC_SEO = {
  '/': ['Bloxology | Base DeFi App', 'Bloxology is a Base-first DeFi app for token swaps, liquidity tools, and portfolio management.'],
  '/help': ['Bloxology Help Center', 'Find answers and support for using Bloxology DeFi tools.'],
  '/about': ['About Bloxology', 'Learn about Bloxology, a Base-first DeFi app for swaps, liquidity, and portfolio tools.'],
  '/contact': ['Contact Bloxology', 'Get in touch with the Bloxology team.'],
  '/partnerships': ['Base Ecosystem Partnerships - Bloxology', 'Explore liquidity and co-marketing partnerships with Bloxology for the Base ecosystem.'],
  '/quests': ['Quests & Rewards - Bloxology', 'Learn how Bloxology quests work, prepare for your first swap, and check campaign status and reward terms.'],
  '/payments': ['Accept Payments - Bloxology', 'Help your small business accept digital payments with Bloxology using secure, transparent wallet-based transactions.'],
  '/guides': ['DeFi Guides for Base Network | Bloxology', 'Educational guides on swapping, liquidity and trading on Base Mainnet with Bloxology.'],
  '/blog': ['Bloxology Blog | Base DeFi Insights', 'Product updates, DeFi education, and practical insights from Bloxology.'],
  '/docs': ['Bloxology Documentation', 'Documentation and learning resources for using Bloxology DeFi tools.'],
};

const PRIVATE_ROUTES = ['/login', '/dashboard', '/swap', '/liquidity', '/lock', '/settings', '/transaction/', '/debug-tokens'];

const RouteSeo = () => {
  const { pathname } = useLocation();
  const entry = PUBLIC_SEO[pathname];
  const isPrivate = PRIVATE_ROUTES.some((route) => pathname === route || pathname.startsWith(route));
  const [title, description] = entry || ['Page not found | Bloxology', 'The requested Bloxology page could not be found.'];

  return (
    <Seo
      title={title}
      description={description}
      url={`${SITE_URL}${pathname === '/' ? '' : pathname}`}
      noindex={isPrivate || !entry}
    />
  );
};

function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <WalletProvider>
          <BaseAuthProvider>
            <Router>
              <RouteSeo />
              <ScrollToTop />
              <AnalyticsTracker />
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1 pt-16">
                  <AnimatePresence mode="wait">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/help" element={<HelpPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/partnerships" element={<PartnershipsPage />} />
                  <Route path="/quests" element={<QuestsPage />} />
                  <Route path="/payments" element={<BusinessPaymentsPage />} />
                  <Route path="/guides" element={<GuidesIndexPage />} />
                  <Route path="/guides/base-mainnet-token-swap-low-fees" element={<BaseMainnetSwapGuidePage />} />
                  <Route path="/guides/understanding-token-swaps-and-liquidity" element={<UnderstandingTokenSwapsLiquidityPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/docs" element={<DocumentationPage />} />
                  
                  {/* Development/Debug Routes - Publicly accessible for testing */}
                  <Route path="/debug-tokens" element={<DebugTokensPage />} />

                  {/* Protected Routes */}
                  <Route 
                    path="/dashboard" 
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/swap" 
                    element={
                      <ProtectedRoute>
                        <SwapPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/liquidity" 
                    element={
                      <ProtectedRoute>
                        <LiquidityPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/lock" 
                    element={
                      <ProtectedRoute>
                        <LockPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/transaction/:hash" 
                    element={
                      <ProtectedRoute>
                        <TransactionDetailsPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/settings" 
                    element={
                      <ProtectedRoute>
                        <SettingsPage />
                      </ProtectedRoute>
                    } 
                  />

                  {/* Catch-all 404 Route */}
                  <Route path="*" element={
                    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                      <h1 className="text-6xl font-extrabold text-[var(--text-primary)] mb-4">404</h1>
                      <p className="text-xl text-[var(--text-secondary)] mb-8">Page not found</p>
                      <a href="/" className="text-primary hover:underline font-medium">Back to home</a>
                    </div>
                  } />
                </Routes>
              </AnimatePresence>
            </main>
            <Footer />
          </div>
          <Toaster />
        </Router>
          </BaseAuthProvider>
        </WalletProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
