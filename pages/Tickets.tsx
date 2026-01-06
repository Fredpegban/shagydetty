
import React, { useState, useEffect, useMemo } from 'react';
import { TICKET_TIERS } from '../constants';
import SectionHeader from '../components/SectionHeader';
import TicketWizard from '../components/TicketWizard';

const Tickets: React.FC = () => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<string | undefined>();
  const [groupSize, setGroupSize] = useState(1);

  // Set target date for Phase 1 pricing end (e.g., 14 days from a fixed baseline or hardcoded date)
  // For this premium site, we'll set it to a date that feels urgent but realistic.
  const targetDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 12);
    date.setHours(23, 59, 59);
    return date.getTime();
  }, []);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const handleSelectTier = (tierId: string) => {
    setSelectedTierId(tierId);
    setIsWizardOpen(true);
  };

  const calculateGroupPrice = (basePrice: string) => {
    const priceNum = parseInt(basePrice.replace(/[^0-9]/g, ''));
    const total = priceNum * groupSize;
    // Apply 5% discount for groups of 5+
    const final = groupSize >= 5 ? total * 0.95 : total;
    return new Intl.NumberFormat('en-NG', { 
      style: 'currency', 
      currency: 'NGN', 
      maximumFractionDigits: 0 
    }).format(final);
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
          {/* Real-time Dynamic Countdown Banner */}
          {!timeLeft.isExpired ? (
            <div className="inline-flex items-center space-x-6 px-8 py-4 bg-brand-gold/10 border border-brand-gold/30 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.05)]">
              <span className="text-xs font-black uppercase tracking-widest text-brand-gold animate-pulse">Phase 1 Pricing Ends In:</span>
              <div className="flex space-x-5 font-serif font-bold text-2xl text-brand-gold">
                <div className="flex flex-col items-center">
                  <span>{timeLeft.days.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-tighter opacity-50 -mt-1 font-sans">Days</span>
                </div>
                <span className="opacity-30">:</span>
                <div className="flex flex-col items-center">
                  <span>{timeLeft.hours.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-tighter opacity-50 -mt-1 font-sans">Hrs</span>
                </div>
                <span className="opacity-30">:</span>
                <div className="flex flex-col items-center">
                  <span>{timeLeft.minutes.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-tighter opacity-50 -mt-1 font-sans">Min</span>
                </div>
                <span className="opacity-30">:</span>
                <div className="flex flex-col items-center w-8">
                  <span>{timeLeft.seconds.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-tighter opacity-50 -mt-1 font-sans">Sec</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="inline-flex items-center px-8 py-4 bg-red-500/10 border border-red-500/30 rounded-full">
              <span className="text-xs font-black uppercase tracking-widest text-red-500">Phase 1 Pricing Has Expired</span>
            </div>
          )}

          {/* Group Booking Toggle */}
          <div className="inline-flex items-center px-6 py-4 bg-brand-charcoal border border-brand-gold/10 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-cream/40 mr-4">Group Size</span>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setGroupSize(Math.max(1, groupSize - 1))} 
                className="text-brand-gold font-black px-2 hover:scale-125 transition-all w-6 h-6 flex items-center justify-center rounded-full hover:bg-brand-gold/10"
              >
                -
              </button>
              <span className="font-serif font-bold text-brand-cream w-4 text-center">{groupSize}</span>
              <button 
                onClick={() => setGroupSize(Math.min(20, groupSize + 1))} 
                className="text-brand-gold font-black px-2 hover:scale-125 transition-all w-6 h-6 flex items-center justify-center rounded-full hover:bg-brand-gold/10"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {TICKET_TIERS.map((tier) => (
          <div 
            key={tier.id}
            className={`relative p-8 flex flex-col h-full border ${
              tier.isPopular ? 'border-brand-gold bg-brand-gold/5 shadow-[0_0_50px_rgba(212,175,55,0.05)]' : 'border-brand-cream/10 bg-brand-charcoal/20'
            } transition-all duration-500 hover:-translate-y-2 group`}
          >
            {tier.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-1.5 bg-brand-gold text-brand-black text-[9px] font-black uppercase tracking-[0.2em] shadow-lg">
                Recommended
              </div>
            )}
            
            <h3 className="text-xl font-bold uppercase tracking-[0.2em] mb-2 text-brand-cream">
              {tier.name}
            </h3>
            
            <div className="mb-10">
              <div className="text-4xl font-serif font-black gold-gradient">
                {groupSize > 1 ? calculateGroupPrice(tier.price) : tier.price}
              </div>
              {groupSize > 1 && (
                <p className="text-[10px] text-brand-gold uppercase tracking-widest mt-2 font-bold">
                  {groupSize}x Guests {groupSize >= 5 && <span className="text-brand-cream/40 ml-1">(-5% Group Discount)</span>}
                </p>
              )}
            </div>

            <ul className="space-y-4 mb-12 flex-grow">
              {tier.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-brand-cream/60 leading-relaxed group-hover:text-brand-cream transition-colors">
                  <svg className="w-4 h-4 text-brand-gold mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handleSelectTier(tier.id)}
              className={`w-full py-5 font-black uppercase tracking-widest text-[10px] transition-all duration-300 ${
                tier.isPopular 
                ? 'bg-brand-gold text-brand-black shadow-xl shadow-brand-gold/10 hover:brightness-110 active:scale-95 shimmer-btn' 
                : 'border border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-black active:scale-95'
              }`}
            >
              Get {groupSize > 1 ? `${groupSize}x ` : ''}{tier.name} Pass
            </button>
          </div>
        ))}
      </div>

      {/* Security Trust Section */}
      <div className="max-w-4xl mx-auto text-center border-t border-brand-gold/10 pt-24">
        <h4 className="text-2xl font-serif font-bold mb-6 italic text-brand-cream">The Gold Standard Security</h4>
        <p className="text-brand-cream/40 leading-relaxed mb-16 max-w-2xl mx-auto font-light">
          Experience uncompromising safety. We utilize blockchain-verified serialization for all digital passes. Your ticket is unique, non-duplicable, and tied to your digital identity for stadium access control.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 opacity-30 grayscale group hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
          <div className="flex flex-col items-center">
            <div className="h-10 w-32 bg-brand-cream/10 rounded-sm mb-3 group-hover:bg-brand-gold/10 transition-colors" />
            <span className="text-[8px] uppercase tracking-[0.3em] font-black">Paystack Secured</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-10 w-32 bg-brand-cream/10 rounded-sm mb-3 group-hover:bg-brand-gold/10 transition-colors" />
            <span className="text-[8px] uppercase tracking-[0.3em] font-black">RFID Integration</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-10 w-32 bg-brand-cream/10 rounded-sm mb-3 group-hover:bg-brand-gold/10 transition-colors" />
            <span className="text-[8px] uppercase tracking-[0.3em] font-black">Official Resale</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-10 w-32 bg-brand-cream/10 rounded-sm mb-3 group-hover:bg-brand-gold/10 transition-colors" />
            <span className="text-[8px] uppercase tracking-[0.3em] font-black">Gate ID Check</span>
          </div>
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
