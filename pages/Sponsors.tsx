
import React, { useState } from 'react';
import { SPONSOR_TIERS } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Sponsors: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', company: '', interest: 'General' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    setTimeout(() => setFormState('success'), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      <SectionHeader 
        title="Brand Integration" 
        subtitle="Align your brand with the pinnacle of Nigerian entertainment. High-impact activations for an aspirational audience of 50,000+."
        centered
      />

      <div className="grid md:grid-cols-3 gap-8">
        {SPONSOR_TIERS.map((tier, i) => (
          <div key={i} className="p-10 border border-brand-gold/10 bg-brand-charcoal/20 flex flex-col group hover:border-brand-gold transition-all">
            <h3 className="text-2xl font-serif font-black uppercase text-brand-gold mb-6 tracking-tighter">{tier.name}</h3>
            <ul className="space-y-4 mb-12 flex-grow">
              {tier.benefits.map((b, j) => (
                <li key={j} className="text-sm text-brand-cream/60 flex items-start">
                  <span className="w-1.5 h-1.5 bg-brand-gold mr-3 mt-1.5 rounded-full shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => {
                setFormData({ ...formData, interest: tier.name });
                document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-4 bg-brand-cream/5 border border-brand-gold/30 text-brand-gold font-bold uppercase tracking-widest text-[10px] hover:bg-brand-gold hover:text-brand-black transition-all"
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>

      <div id="inquiry-form" className="bg-brand-charcoal/40 p-12 max-w-4xl mx-auto border border-brand-gold/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl rounded-full" />
        
        {formState === 'success' ? (
          <div className="text-center py-10 animate-in zoom-in duration-500">
            <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-8 h-8 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-3xl font-serif font-bold gold-gradient mb-4 uppercase">Inquiry Received</h3>
            <p className="text-brand-cream/60 italic max-w-md mx-auto mb-8">
              Our brand strategy team will review your profile and reach out with the official 2024 Partnership Deck within 24 hours.
            </p>
            <button onClick={() => setFormState('idle')} className="text-brand-gold uppercase text-[10px] font-black tracking-widest border-b border-brand-gold/30 pb-1">Submit Another Request</button>
          </div>
        ) : (
          <>
            <h3 className="text-3xl font-serif font-bold mb-8 text-center uppercase tracking-tight gold-gradient">Request Partnership Deck</h3>
            <form className="grid md:grid-cols-2 gap-8" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Contact Person</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-5 text-brand-cream focus:border-brand-gold outline-none transition-all" 
                  placeholder="e.g. Segun Adeyemi" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Company Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-5 text-brand-cream focus:border-brand-gold outline-none transition-all" 
                  placeholder="name@brand.com" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Company Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.company}
                  onChange={e => setFormData({...formData, company: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-5 text-brand-cream focus:border-brand-gold outline-none transition-all" 
                  placeholder="Global Brand Ltd" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Interest Level</label>
                <select 
                  value={formData.interest}
                  onChange={e => setFormData({...formData, interest: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-5 text-brand-cream focus:border-brand-gold outline-none appearance-none cursor-pointer"
                >
                  <option>Gold Sponsor</option>
                  <option>Platinum Partner</option>
                  <option>Headline Title Sponsor</option>
                  <option>Activation Vendor</option>
                </select>
              </div>
              <button 
                disabled={formState === 'loading'}
                className="md:col-span-2 w-full py-6 bg-brand-gold text-brand-black font-black uppercase tracking-[0.3em] text-sm hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {formState === 'loading' ? (
                  <svg className="animate-spin h-5 w-5 mr-3 text-brand-black" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Request Deck & Details'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Sponsors;
