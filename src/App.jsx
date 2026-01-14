import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import { BackgroundNodes } from './components/common/BackgroundNodes';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import ScrollToTop from './components/utils/ScrollToTop';

// Views
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { ServicesView } from './views/ServicesView';
import PrivacyView from './views/PrivacyView';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen selection:bg-secondary selection:text-white noise-fx bg-white">
        <BackgroundNodes />
        <Navbar />
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/about" element={<AboutView />} />
            <Route path="/services" element={<ServicesView />} />
            <Route path="/contact" element={<ContactView />} />
            <Route path="/privacy" element={<PrivacyView />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}