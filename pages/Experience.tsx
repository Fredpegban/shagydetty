
import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';

const Experience: React.FC = () => {
  const [viewMode, setViewMode] = useState<'info' | 'map'>('info');
  const [activeZone, setActiveZone] = useState<number | null>(null);

  const features = [
    { title: "Sonic Immersion", desc: "A custom line-array audio setup tuned specifically for the Stadium's acoustics." },
    { title: "Elite Hospitality", desc: "From mixology bars to private butler service in the Gold Tables." },
    { title: "High-Octane Hype", desc: "Sagamu's finest DJ squads and the nation's top Hype Masters." },
    { title: "Stadium Security", desc: "Over 200 trained personnel and multi-zone electronic check-ins." }
  ];

  const zones = [
    { name: "Gold Tables", color: "bg-brand-gold", description: "Elevated platforms with full concierge. Unlimited drinks & direct main-stage line of sight.", capacity: "50 Tables" },
    { name: "VIP Lounge", color: "bg-brand-cream/30", description: "Standard elevated viewing with private bar access and separate entry gate.", capacity: "2,000 Capacity" },
    { name: "Main Pit", color: "bg-brand-cream/10", description: "The high-energy heart of the concert. Closest standing area to the stage.", capacity: "10,000 Capacity" },
    { name: "General Access", color: "bg-brand-charcoal", description: "Expansive stadium floor with multiple food and merchandise hubs.", capacity: "38,000 Capacity" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <SectionHeader 
          title="The Experience" 
          subtitle="A meticulous curation of sound, sight, and service."
        />
        <div className="flex p-1 bg-brand-charcoal border border-brand-gold/10 rounded-sm">
          <button 
            onClick={() => setViewMode('info')}
            className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'info' ? 'bg-brand-gold text-brand-black shadow-lg' : 'text-brand-cream/40 hover:text-brand-gold'}`}
          >
            Experience Guide
          </button>
          <button 
            onClick={() => setViewMode('map')}
            className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'map' ? 'bg-brand-gold text-brand-black shadow-lg' : 'text-brand-cream/40 hover:text-brand-gold'}`}
          >
            Interactive Map
          </button>
        </div>
      </div>

      {viewMode === 'info' ? (
        <div className="grid md:grid-cols-2 gap-24 items-start animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-16">
            {features.map((f, i) => (
              <div key={i} className="group border-l border-brand-gold/10 pl-10 hover:border-brand-gold transition-colors">
                <span className="text-[10px] font-black text-brand-gold tracking-[0.4em] uppercase mb-4 block">Point 0{i+1}</span>
                <h3 className="text-3xl font-serif font-bold mb-6 text-brand-cream">{f.title}</h3>
                <p className="text-brand-cream/50 text-lg font-light leading-relaxed italic">
                  "{f.desc}"
                </p>
              </div>
            ))}
          </div>
          <div className="relative sticky top-32">
            <div className="aspect-[3/4] bg-brand-charcoal overflow-hidden border border-brand-gold/10">
              <img src="https://picsum.photos/seed/shagyexp/800/1200" alt="Venue Visualization" className="w-full h-full object-cover grayscale opacity-40 transition-transform duration-[2s] hover:scale-110" />
              <div className="absolute inset-0 p-12 flex flex-col justify-end bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent">
                <p className="text-brand-gold font-black uppercase tracking-widest text-[10px] mb-4">Location Focus</p>
                <h4 className="text-4xl font-serif font-bold mb-6 uppercase tracking-tighter">Sagamu Stadium Transformation</h4>
                <p className="text-brand-cream/60 text-sm leading-relaxed italic">
                  Converting the Ogun State Stadium into a world-class venue featuring tiered viewing and an immersive 360° stage setup for 50,000 souls.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 aspect-video bg-brand-charcoal/40 border border-brand-gold/10 relative p-12 overflow-hidden flex flex-col items-center justify-center group">
             {/* Mock Map Layout */}
             <div className="relative w-full max-w-xl aspect-square border-2 border-brand-gold/20 rounded-full flex items-center justify-center">
                <div className="absolute w-2/3 h-2/3 border-2 border-brand-gold/40 rounded-full flex items-center justify-center">
                  <div className="absolute w-1/2 h-1/2 bg-brand-gold/20 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.5em]">Stage</span>
                  </div>
                </div>
                
                {/* Zones as clickable regions */}
                {zones.map((zone, i) => (
                  <button 
                    key={i}
                    onClick={() => setActiveZone(i)}
                    className={`absolute flex items-center justify-center transition-all ${activeZone === i ? 'scale-110 ring-2 ring-brand-gold' : 'hover:bg-brand-gold/5'}`}
                    style={{
                      width: `${100 - (i * 20)}%`,
                      height: `${100 - (i * 20)}%`,
                      borderRadius: '50%',
                      zIndex: 10 - i,
                      border: '1px solid rgba(212, 175, 55, 0.1)'
                    }}
                  />
                ))}
             </div>
             <p className="absolute bottom-8 text-[10px] text-brand-cream/30 uppercase tracking-[0.5em]">Click zones to inspect details</p>
          </div>

          <div className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-brand-gold uppercase tracking-tighter border-b border-brand-gold/20 pb-4">Zone Inspector</h4>
            {activeZone !== null ? (
              <div className="animate-in slide-in-from-bottom-2 duration-500">
                <div className={`w-12 h-1.5 mb-6 ${zones[activeZone].color}`} />
                <h5 className="text-3xl font-serif font-bold text-brand-cream mb-4 uppercase">{zones[activeZone].name}</h5>
                <p className="text-brand-cream/60 italic leading-relaxed mb-8">{zones[activeZone].description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-brand-charcoal border border-brand-cream/5">
                    <p className="text-[10px] uppercase tracking-widest text-brand-gold font-black mb-1">Capacity</p>
                    <p className="font-bold text-sm">{zones[activeZone].capacity}</p>
                  </div>
                  <div className="p-4 bg-brand-charcoal border border-brand-cream/5">
                    <p className="text-[10px] uppercase tracking-widest text-brand-gold font-black mb-1">Access</p>
                    <p className="font-bold text-sm">Gate {activeZone + 1}</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.hash = '#tickets'}
                  className="w-full mt-12 py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-xs hover:scale-105 transition-all"
                >
                  Purchase {zones[activeZone].name}
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-dashed border-brand-gold/10">
                <p className="text-brand-cream/20 italic">Select a zone on the venue layout to view specific amenities and proximity data.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Schedule Strip */}
      <div className="grid md:grid-cols-3 gap-8 border-t border-brand-gold/10 pt-20">
        {[
          { label: "Gates Open", time: "16:00" },
          { label: "Comedy & Hype", time: "18:00" },
          { label: "Main Stage", time: "20:00" },
          { label: "Headline Show", time: "22:00" },
          { label: "After Hours", time: "01:00" },
          { label: "Close", time: "04:00" }
        ].map((item, i) => (
          <div key={i} className="p-8 border border-brand-gold/10 bg-brand-charcoal/20 flex justify-between items-center group hover:bg-brand-gold/5 transition-all">
            <span className="font-bold uppercase tracking-widest text-[10px] text-brand-cream/60 group-hover:text-brand-gold transition-colors">{item.label}</span>
            <span className="font-serif text-2xl font-black text-brand-gold">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
