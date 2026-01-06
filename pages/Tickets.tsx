
import React, { useState, useEffect } from 'react';
import { TICKET_TIERS } from '../constants';
import SectionHeader from '../components/SectionHeader';
import TicketWizard from '../components/TicketWizard';

const Tickets: React.FC = () => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<string | undefined>();
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 5, mins: 44, secs: 30 });
  const [groupSize, setGroupSize] = useState(1);

  // Simulated countdown for price increase
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectTier = (tierId: string) => {
    setSelectedTierId(tierId);
    setIsWizardOpen(true);
  };

  const calculateGroupPrice = (basePrice: string) => {
    const priceNum = parseInt(basePrice.replace(/[^0-9]/g, ''));
    const total = priceNum * groupSize;
    // Apply 5% discount for groups of 5+
    const final = groupSize >= 5 ? total * 0.95 : total;
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(final);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      <div className="text-center space-y-8">
        <SectionHeader 
          title="Secure Your Access" 
          subtitle="Choose your tier. From the roaring energy of the pit to the refined luxury of private tables."
          centered
        />
        
        <div className="flex flex-wrap items-center justify-center gap-6">
          {/* Urgency Banner */}
          <div className="inline-flex items-center space-x-6 px-8 py-4 bg-brand-gold/10 border border-brand-gold/30 rounded-full animate-pulse">
            <span className="text-xs font-black uppercase tracking-widest text-brand-gold">Phase 1 Pricing Ends In:</span>
            <div className="flex space-x-4 font-serif font-bold text-xl text-brand-gold">
              <span>{timeLeft.days}d</span>
              <span>{timeLeft.hours}h</span>
              <span>{timeLeft.mins}m</span>
              <span className="w-8">{timeLeft.secs}s</span>
            </div>
          </div>

          {/* Group Booking Toggle */}
          <div className="inline-flex items-center px-6 py-4 bg-brand-charcoal border border-brand-gold/10 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-cream/40 mr-4">Group Size</span>
            <div className="flex items-center space-x-4">
              <button onClick={() => setGroupSize(Math.max(1, groupSize - 1))} className="text-brand-gold font-black px-2 hover:scale-125 transition-all">-</button>
              <span className="font-serif font-bold text-brand-cream w-4 text-center">{groupSize}</span>
              <button onClick={() => setGroupSize(Math.min(20, groupSize + 1))} className="text-brand-gold font-black px-2 hover:scale-125 transition-all">+</button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {TICKET_TIERS.map((tier) => (
          <div 
            key={tier.id}
            className={`relative p-8 flex flex-col h-full border ${
              tier.isPopular ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-cream/10 bg-brand-charcoal/20'
            } transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)]`}
          >
            {tier.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-brand-gold text-brand-black text-[10px] font-black uppercase tracking-widest">
                Recommended
              </div>
            )}
            <h3 className="text-xl font-bold uppercase tracking-widest mb-2 text-brand-cream">
              {tier.name}
            </h3>
            <div className="mb-8">
              <div className="text-4xl font-serif font-black gold-gradient">
                {groupSize > 1 ? calculateGroupPrice(tier.price) : tier.price}
              </div>
              {groupSize > 1 && (
                <p className="text-[10px] text-brand-cream/40 uppercase tracking-widest mt-1">
                  Total for {groupSize} guests {groupSize >= 5 && <span className="text-brand-gold">(5% Group Disc Applied)</span>}
                </p>
              )}
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              {tier.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-brand-cream/70 leading-relaxed">
                  <svg className="w-4 h-4 text-brand-gold mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => handleSelectTier(tier.id)}
              className={`w-full py-4 font-black uppercase tracking-widest text-sm transition-all ${
                tier.isPopular ? 'bg-brand-gold text-brand-black shadow-lg shadow-brand-gold/20' : 'border border-brand-gold text-brand-gold hover:bg-brand-gold/10'
              }`}
            >
              Get {groupSize > 1 ? `${groupSize}x ` : ''}{tier.name} Pass
            </button>
          </div>
        ))}
      </div>

      {/* Trust Sign-off */}
      <div className="max-w-4xl mx-auto text-center border-t border-brand-gold/10 pt-20">
        <h4 className="text-2xl font-serif font-bold mb-6 italic">The Gold Standard Security</h4>
        <p className="text-brand-cream/60 leading-relaxed mb-12 max-w-2xl mx-auto">
          We utilize blockchain-verified serialization for all digital passes. Your ticket is unique, non-duplicable, and tied to your identity for stadium access control.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex flex-col items-center"><div className="h-8 w-24 bg-brand-cream/20 rounded mb-2" /><span className="text-[8px] uppercase tracking-widest font-bold">Paystack Verified</span></div>
          <div className="flex flex-col items-center"><div className="h-8 w-24 bg-brand-cream/20 rounded mb-2" /><span className="text-[8px] uppercase tracking-widest font-bold">Secure Gate Access</span></div>
          <div className="flex flex-col items-center"><div className="h-8 w-24 bg-brand-cream/20 rounded mb-2" /><span className="text-[8px] uppercase tracking-widest font-bold">Verified Resale Only</span></div>
          <div className="flex flex-col items-center"><div className="h-8 w-24 bg-brand-cream/20 rounded mb-2" /><span className="text-[8px] uppercase tracking-widest font-bold">Official ID Check</span></div>
        </div>
      </div>

      {isWizardOpen && (
        <TicketWizard 
          onClose={() => setIsWizardOpen(false)} 
          initialTierId={selectedTierId} 
        />
      )}
    </div>
  );
};

export default Tickets;
