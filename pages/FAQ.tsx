
import React, { useState, useMemo } from 'react';
import { FAQS } from '../constants';
import SectionHeader from '../components/SectionHeader';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const quickTags = ["Security", "Parking", "Tickets", "VIP", "Venue", "Refunds"];

  const filteredFaqs = useMemo(() => {
    return FAQS.filter(f => 
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      f.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">
      <SectionHeader 
        title="Knowledge Base" 
        subtitle="Everything you need to know about the most elite night in Sagamu. From security protocols to ticket upgrades."
        centered
      />

      <div className="space-y-8">
        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-brand-gold/50 group-focus-within:text-brand-gold transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics (e.g. security, upgrade, parking...)"
            className="w-full bg-brand-charcoal/40 border border-brand-gold/10 p-6 pl-16 text-brand-cream outline-none focus:border-brand-gold focus:bg-brand-charcoal/60 transition-all rounded-sm font-light tracking-wide"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-6 flex items-center text-brand-cream/30 hover:text-brand-gold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>

        {/* Quick Tags */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-cream/20 mr-2">Suggestions:</span>
          {quickTags.map(tag => (
            <button 
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all ${
                searchQuery.toLowerCase() === tag.toLowerCase() 
                ? 'bg-brand-gold border-brand-gold text-brand-black' 
                : 'border-brand-gold/20 text-brand-gold/60 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((item, i) => (
            <div key={i} className="border border-brand-gold/10 bg-brand-charcoal/30 hover:border-brand-gold/30 transition-all group">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left transition-colors"
              >
                <span className={`text-lg font-serif font-bold uppercase tracking-tight transition-colors ${openIndex === i ? 'text-brand-gold' : 'text-brand-cream group-hover:text-brand-gold/80'}`}>{item.question}</span>
                <span className={`text-brand-gold transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-6 pt-0 text-brand-cream/60 leading-relaxed font-light italic border-t border-brand-gold/5 mt-2">
                  {item.answer}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 border border-dashed border-brand-gold/10">
            <div className="w-16 h-16 bg-brand-gold/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-brand-gold/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-brand-cream/40 italic">No matching results found for "{searchQuery}"</p>
            <button onClick={() => setSearchQuery('')} className="mt-6 text-brand-gold font-black uppercase text-[10px] tracking-[0.3em] border-b border-brand-gold/30 pb-1">Reset Filters</button>
          </div>
        )}
      </div>

      <div className="mt-20 text-center p-12 border border-brand-gold/10 bg-brand-gold/[0.02] rounded-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl pointer-events-none" />
        <h4 className="text-2xl font-serif font-bold mb-4 uppercase gold-gradient tracking-tight">Still seeking clarity?</h4>
        <p className="text-brand-cream/60 mb-8 font-light italic leading-relaxed max-w-lg mx-auto">
          Our VIP concierge and general support teams are standing by 24/7 to assist with your specific logistical or ticketing requirements.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => window.location.hash = '#contact'}
            className="px-10 py-4 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-lg active:scale-95"
          >
            Direct Concierge
          </button>
          <a href="mailto:support@shagydecember.com" className="px-10 py-4 border border-brand-gold/30 text-brand-gold font-bold uppercase tracking-widest text-[10px] hover:bg-brand-gold/10 transition-all">
            Email Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
