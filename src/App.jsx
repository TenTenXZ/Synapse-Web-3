import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const DAppDashboard = lazy(() => import('./pages/DAppDashboard'));

function App() {
  return (
    <>
      <CustomCursor />
      <Header />
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen bg-background">
          <div className="flex flex-col items-center gap-4">
            <span className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_15px_rgba(208,188,255,1)] animate-pulse"></span>
            <span className="font-label-mono text-outline text-sm">LOADING_MODULE...</span>
          </div>
        </div>
      }>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/dapp" element={<DAppDashboard />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
