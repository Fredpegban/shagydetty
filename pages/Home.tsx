
import React from 'react';
import { Page } from '../types';
import { HERO_VARIANTS, VENUE, CAPACITY } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-32">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl">
          <div className="inline-block px-5 py-2 mb-10 border border-brand-gold/30 rounded-full bg-brand-black/50 backdrop-blur-md animate-in fade-in">
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em]">{VENUE} | {CAPACITY}</span>
          </div>
          
          <h1 className="text-6xl md:text-[10rem] font-serif font-black mb-12 leading-[0.8] uppercase tracking-tighter animate-in slide-in-from-bottom [animation-delay:200ms]">
            {HERO_VARIANTS.headlines[0]}
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-cream/70 mb-16 max-w-3xl mx-auto font-light leading-relaxed animate-in slide-in-from-bottom [animation-delay:400ms]">
            {HERO_VARIANTS.subheadlines[0]}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in slide-in-from-bottom [animation-delay:600ms]">
            <a
              href={`#${Page.Tickets}`}
              className="w-full sm:w-auto px-16 py-7 bg-brand-gold text-brand-black font-black uppercase tracking-[0.3em] text-sm hover:scale-105 transition-all shadow-2xl active:scale-95 shimmer-btn"
            >
              Get Tickets
            </a>
            <a
              href={`#${Page.Sponsors}`}
              className="w-full sm:w-auto px-16 py-7 border border-brand-gold/40 text-brand-gold font-bold uppercase tracking-[0.3em] text-sm hover:bg-brand-gold/10 transition-all active:scale-95"
            >
              Partner With Us
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 animate-bounce">
          <span className="text-[9px] uppercase tracking-[0.5em] mb-3">Scroll To Explore</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent" />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-brand-gold/10 divide-y md:divide-y-0 md:divide-x divide-brand-gold/10 bg-brand-charcoal/20">
          {[
            { value: "50K+", label: "Elite Souls" },
            { value: "ZERO", label: "Security Compromise" },
            { value: "TOP 10", label: "A-List Giants" }
          ].map((stat, i) => (
            <div key={i} className="p-16 text-center hover:bg-brand-gold/[0.03] transition-colors group">
              <h3 className="text-brand-gold text-6xl font-serif font-black mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500">{stat.value}</h3>
              <p className="text-brand-cream/40 uppercase tracking-[0.4em] text-[10px] font-black">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VISION SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32 items-center">
        <div className="space-y-12">
          <SectionHeader 
            title="The Blueprint" 
            subtitle="Sagamu is the heartbeat. We are the rhythm. Shagy Detty December is a landmark shift from 'regular' to 'remarkable'."
          />
          <p className="text-brand-cream/60 leading-relaxed text-xl font-light italic">
            "We've spent months engineering an experience that respects your time, your safety, and your standard for luxury. No long queues. No compromises."
          </p>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              "360° Visual Spectacle",
              "Bespoke VIP Hospitality",
              "RFID Gate Control",
              "Multi-Zone Audio"
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4 border-l-2 border-brand-gold/20 pl-6 py-2">
                <span className="text-brand-gold font-black uppercase tracking-widest text-[10px]">{item}</span>
              </div>
            ))}
          </div>
          <a href={`#${Page.Experience}`} className="inline-flex items-center space-x-4 group">
            <span className="text-brand-gold font-black uppercase tracking-[0.4em] text-xs">Explore The Layout</span>
            <span className="w-12 h-[1px] bg-brand-gold/30 group-hover:w-20 transition-all duration-500" />
          </a>
        </div>
        <div className="relative aspect-[4/5] bg-brand-charcoal overflow-hidden border border-brand-gold/10 shadow-2xl group">
          <img 
            src="https://picsum.photos/seed/shagyhero/900/1200" 
            alt="Event Atmosphere" 
            className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-[3s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12 right-12">
            <span className="text-brand-gold text-[10px] font-black tracking-[0.5em] uppercase mb-4 block">Sagamu Stadium</span>
            <h4 className="text-5xl font-serif font-bold text-brand-cream uppercase tracking-tight">The Arena of Giants</h4>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="bg-brand-gold px-6 py-32 text-brand-black text-center relative overflow-hidden shimmer-btn">
        <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center overflow-hidden">
          <span className="text-[25rem] font-black select-none leading-none rotate-12">SHAGY</span>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-serif font-black uppercase mb-10 tracking-tighter leading-none">History is unfolding.</h2>
          <p className="text-2xl md:text-3xl font-bold mb-16 opacity-90 leading-relaxed italic max-w-3xl mx-auto">
            Secure your spot in the most talked-about night of the year before Phase 2 pricing begins.
          </p>
          <a
            href={`#${Page.Tickets}`}
            className="inline-block px-20 py-8 bg-brand-black text-brand-gold font-black uppercase tracking-[0.4em] text-lg hover:scale-110 transition-all shadow-[0_20px_60px_rgba(0,0,0,0.4)] active:scale-95"
          >
            Claim Your Access
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
