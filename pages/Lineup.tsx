
import React, { useState, useEffect } from 'react';
import SectionHeader from '../components/SectionHeader';

const Lineup: React.FC = () => {
  const [isAlertActive, setIsAlertActive] = useState(false);
  const [email, setEmail] = useState('');
  const [nextRevealTime, setNextRevealTime] = useState({ days: 3, hours: 14, mins: 22, secs: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setNextRevealTime(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const artists = [
    { name: "HEADLINER 1", role: "Afro-Fusion Giant", revealDate: "Dec 1st", status: "locked" },
    { name: "HEADLINER 2", role: "Grammy-Nominated Star", revealDate: "Dec 5th", status: "locked" },
    { name: "SPECIAL GUEST", role: "Legendary Surprise", revealDate: "Dec 10th", status: "locked" },
    { name: "COMEDY KING", role: "Top Nigerian Comic", revealDate: "Dec 12th", status: "locked" },
  ];

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAlertActive(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-brand-gold/10 pb-12">
        <SectionHeader 
          title="The Roster" 
          subtitle="A curated assembly of giants. We're revealing our A-list lineup in phases."
        />
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold mb-2">Next Reveal In</p>
          <div className="flex space-x-4 font-serif text-3xl font-black text-brand-cream italic">
            <span>{nextRevealTime.days}d</span>
            <span>{nextRevealTime.hours}h</span>
            <span>{nextRevealTime.mins}m</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {artists.map((artist, i) => (
          <div key={i} className="relative aspect-video bg-brand-charcoal overflow-hidden group border border-brand-gold/5 hover:border-brand-gold/30 transition-all duration-500">
            <div className="absolute inset-0 bg-brand-black/90 z-10" />
            <img 
              src={`https://picsum.photos/seed/artist${i}/1200/675`} 
              alt="Artist Reveal Placeholder" 
              className="w-full h-full object-cover grayscale opacity-20 group-hover:scale-105 transition-transform duration-[3s]"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 border border-brand-gold/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                <svg className="w-5 h-5 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <span className="text-brand-gold text-[10px] font-black tracking-[0.5em] mb-4 uppercase">{artist.role}</span>
              <h3 className="text-4xl md:text-5xl font-serif font-black uppercase tracking-tighter text-brand-cream/40 mb-2">
                REVEALING
              </h3>
              <p className="text-brand-gold font-bold italic text-lg">{artist.revealDate}</p>
            </div>
            
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden pointer-events-none">
              <div className="absolute top-4 right-[-32px] w-32 h-6 bg-brand-gold/10 rotate-45 flex items-center justify-center">
                <span className="text-[8px] font-black text-brand-gold uppercase tracking-widest">PHASE 0{i+1}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-brand-charcoal/40 p-12 border border-brand-gold/10 text-center max-w-4xl mx-auto relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-[2s]" />
        {!isAlertActive ? (
          <>
            <h4 className="text-2xl font-serif font-bold mb-6 gold-gradient uppercase tracking-tight">Access the Reveal Drop</h4>
            <p className="text-brand-cream/60 mb-10 italic max-w-lg mx-auto leading-relaxed">
              Don't wait for social media. Join our priority SMS/Email list to get the reveal links 120 minutes before the public announcement.
            </p>
            <form onSubmit={handleAlertSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Secure Email Address" 
                className="flex-grow bg-brand-black border border-brand-cream/10 p-5 text-brand-cream outline-none focus:border-brand-gold transition-all text-sm placeholder:text-brand-cream/20"
              />
              <button className="px-10 py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl active:scale-95">
                Enable Instant Alerts
              </button>
            </form>
          </>
        ) : (
          <div className="animate-in zoom-in duration-500 py-6">
            <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h4 className="text-2xl font-serif font-bold mb-4 uppercase text-brand-gold">Priority Enabled</h4>
            <p className="text-brand-cream/60 italic">Confirmed. Check your inbox for your priority ID. We'll reach out to {email} as soon as the first giant is confirmed.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lineup;
