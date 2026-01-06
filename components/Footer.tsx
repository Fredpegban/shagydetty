
import React from 'react';
// Fixed: Page is exported from ../types, not ../constants
import { Page } from '../types';
import { BRAND_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-serif font-black gold-gradient mb-6 uppercase tracking-tighter">SHAGY.</h2>
            <p className="text-brand-cream/40 max-w-sm font-light italic leading-relaxed text-sm">
              The flagship December event in Sagamu Town. Combining global standards with Nigerian energy to create the gold standard of entertainment.
            </p>
          </div>
          <div>
            <h4 className="text-brand-gold text-xs font-black uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-tight text-brand-cream/60">
              <li><a href={`#${Page.Home}`} className="hover:text-brand-gold">Home</a></li>
              <li><a href={`#${Page.Lineup}`} className="hover:text-brand-gold">Lineup</a></li>
              <li><a href={`#${Page.Tickets}`} className="hover:text-brand-gold">Tickets</a></li>
              <li><a href={`#${Page.FAQ}`} className="hover:text-brand-gold">Safety & FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-brand-gold text-xs font-black uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-tight text-brand-cream/60">
              <li><a href="#" className="hover:text-brand-gold">Terms of Entry</a></li>
              <li><a href="#" className="hover:text-brand-gold">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-gold">Refund Policy</a></li>
              <li><a href="#" className="hover:text-brand-gold">Cookie Settings</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-brand-cream/5 space-y-4 md:space-y-0">
          <p className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30">
            &copy; {new Date().getFullYear()} Shagy Detty December. All Rights Reserved.
          </p>
          <div className="flex space-x-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
            <span className="text-[10px] font-black tracking-widest border border-brand-cream/20 px-3 py-1">SECURE ACCESS</span>
            <span className="text-[10px] font-black tracking-widest border border-brand-cream/20 px-3 py-1">ELITE LOGISTICS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
