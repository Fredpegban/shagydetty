
import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Lineup', value: Page.Lineup },
    { label: 'Experience', value: Page.Experience },
    { label: 'Sponsors', value: Page.Sponsors },
    { label: 'FAQ', value: Page.FAQ },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href={`#${Page.Home}`} className="flex items-center group">
          <span className="font-serif text-3xl font-black tracking-tighter gold-gradient group-hover:scale-105 transition-transform duration-300">
            SHAGY.
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <a
              key={item.value}
              href={`#${item.value}`}
              className={`text-[10px] font-black tracking-[0.25em] transition-all uppercase relative py-2 ${
                currentPage === item.value 
                ? 'text-brand-gold' 
                : 'text-brand-cream/50 hover:text-brand-gold'
              }`}
            >
              {item.label}
              {currentPage === item.value && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-gold animate-in fade-in" />
              )}
            </a>
          ))}
          <a
            href={`#${Page.Tickets}`}
            className="px-8 py-3 bg-brand-gold text-brand-black text-[10px] font-black uppercase tracking-[0.2em] rounded-sm hover:scale-105 transition-all shadow-[0_10px_30px_rgba(212,175,55,0.2)] active:scale-95 shimmer-btn"
          >
            Get Tickets
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-brand-gold p-2 hover:bg-brand-gold/10 rounded-full transition-colors"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 top-20 bg-brand-black/95 backdrop-blur-xl transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'}`}>
        <div className="p-10 space-y-8 flex flex-col items-center text-center">
          {navItems.map((item) => (
            <a
              key={item.value}
              href={`#${item.value}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-3xl font-serif font-black uppercase tracking-tight ${currentPage === item.value ? 'text-brand-gold' : 'text-brand-cream/60'}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`#${Page.Tickets}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full py-6 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm rounded-sm"
          >
            Purchase Tickets
          </a>
          <a
            href={`#${Page.Contact}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-brand-gold font-bold uppercase tracking-widest text-[10px] border-b border-brand-gold/30 pb-1"
          >
            Contact Concierge
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
