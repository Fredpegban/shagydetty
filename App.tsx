
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Home from './pages/Home';
import Tickets from './pages/Tickets';
import Lineup from './pages/Lineup';
import Experience from './pages/Experience';
import Sponsors from './pages/Sponsors';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WaitlistPopup from './components/WaitlistPopup';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [showWaitlist, setShowWaitlist] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const fullHash = window.location.hash.slice(1);
      // Split to handle section anchors like #sponsors/inquiry-form
      const [pageSlug] = fullHash.split('/');
      const page = pageSlug.toLowerCase();
      
      const validPage = Object.values(Page).find(p => p === page);
      
      if (validPage) {
        setCurrentPage(validPage);
      } else if (!page || page === '') {
        setCurrentPage(Page.Home);
      } else {
        setCurrentPage(Page.Home);
        window.location.hash = Page.Home;
      }
      
      // If no sub-anchor is present, scroll to top. 
      // Otherwise, the browser's default behavior will handle the scroll to ID if the component has mounted.
      if (!fullHash.includes('/')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    // Engagement Popup
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('hasSeenWaitlist')) {
        setShowWaitlist(true);
        sessionStorage.setItem('hasSeenWaitlist', 'true');
      }
    }, 15000);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      clearTimeout(timer);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home: return <Home />;
      case Page.Tickets: return <Tickets />;
      case Page.Lineup: return <Lineup />;
      case Page.Experience: return <Experience />;
      case Page.Sponsors: return <Sponsors />;
      case Page.FAQ: return <FAQ />;
      case Page.Contact: return <Contact />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-black text-brand-cream overflow-x-hidden">
      <Navbar currentPage={currentPage} />
      
      <main className="flex-grow pt-20">
        <div key={currentPage} className="animate-in fade-in slide-in-from-bottom">
          {renderPage()}
        </div>
      </main>

      <Footer />
      
      {showWaitlist && (
        <WaitlistPopup onClose={() => setShowWaitlist(false)} />
      )}
    </div>
  );
};

export default App;
