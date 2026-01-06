
import React, { useState, useEffect } from 'react';

interface WaitlistPopupProps {
  onClose: () => void;
}

const WaitlistPopup: React.FC<WaitlistPopupProps> = ({ onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-black/95 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="relative w-full max-w-xl bg-brand-charcoal border border-brand-gold/30 p-8 md:p-12 shadow-[0_0_50px_rgba(212,175,55,0.15)] overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
        
        {!isSubmitted ? (
          <div className="relative z-10 animate-in slide-in-from-bottom-4 duration-700">
            <button 
              onClick={onClose}
              className="absolute -top-4 -right-4 text-brand-cream/30 hover:text-brand-gold p-2 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="inline-block px-3 py-1 border border-brand-gold/40 mb-6 bg-brand-gold/5">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.3em]">Priority Access Only</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-black gold-gradient mb-6 uppercase tracking-tighter leading-none">
              The List Is Closing.
            </h2>
            
            <p className="text-brand-cream/60 text-lg mb-8 font-light italic leading-relaxed">
              50,000 seats. Millions watching. Secure your priority alert before tickets go public to the world.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "24-Hour Early Access to all tiers",
                "Instant Lineup & Guest reveals",
                "First dibs on VVIP Tables (Limited)"
              ].map((text, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm font-bold uppercase tracking-tight text-brand-cream/80">
                  <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  required
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-brand-black border border-brand-cream/10 p-4 text-brand-cream outline-none focus:border-brand-gold transition-colors text-sm"
                />
                <input 
                  required
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-brand-black border border-brand-cream/10 p-4 text-brand-cream outline-none focus:border-brand-gold transition-colors text-sm"
                />
              </div>
              <div className="relative">
                <select className="w-full bg-brand-black border border-brand-cream/10 p-4 text-brand-cream outline-none focus:border-brand-gold transition-colors text-sm appearance-none cursor-pointer">
                  <option value="" disabled selected>How likely are you to attend?</option>
                  <option>Definitely attending</option>
                  <option>Likely to attend</option>
                  <option>Just interested for now</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
              
              <button className="w-full py-5 bg-brand-gold text-brand-black font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.02] transition-all shadow-xl">
                Secure My Early Access
              </button>
              
              <p className="text-[10px] text-center text-brand-cream/30 uppercase tracking-widest mt-4">
                No spam. Official Gold Standard updates only.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-10 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-3xl font-serif font-black gold-gradient mb-4 uppercase tracking-tighter">You're On The List.</h2>
            <p className="text-brand-cream/60 max-w-sm mx-auto mb-10 leading-relaxed italic">
              Welcome to the elite. Watch your inbox—the Gold Standard ticket release date will be announced exclusively to you first.
            </p>
            <button 
              onClick={onClose}
              className="w-full py-4 border border-brand-gold/20 text-brand-gold font-bold uppercase tracking-widest text-xs hover:bg-brand-gold/5 transition-all"
            >
              Return to Site
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaitlistPopup;
