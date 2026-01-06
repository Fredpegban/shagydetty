
import React from 'react';
import SectionHeader from '../components/SectionHeader';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-20">
      <div>
        <SectionHeader 
          title="Direct Channels" 
          subtitle="Whether you're a fan, a brand, or the press—we're ready to connect."
        />
        
        <div className="space-y-12 mt-12">
          <div>
            <h4 className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-4">Official Email</h4>
            <p className="text-3xl font-serif font-bold text-brand-cream">hello@shagydecember.com</p>
          </div>
          <div>
            <h4 className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-4">Concierge & Tables</h4>
            <p className="text-3xl font-serif font-bold text-brand-cream">+234 800 SHAGY DETTY</p>
          </div>
          <div>
            <h4 className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-4">Social Ecosystem</h4>
            <div className="flex space-x-8 mt-4">
              {['Instagram', 'Twitter', 'TikTok'].map(platform => (
                <a key={platform} href="#" className="text-lg font-bold text-brand-cream/60 hover:text-brand-gold transition-colors underline underline-offset-8 decoration-brand-gold/30 hover:decoration-brand-gold">
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-brand-charcoal/40 p-12 border border-brand-gold/10">
        <h3 className="text-2xl font-serif font-bold mb-8 uppercase tracking-tighter gold-gradient">Direct Message</h3>
        <form className="space-y-6" onSubmit={e => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" className="w-full bg-brand-black border border-brand-cream/10 p-4 outline-none focus:border-brand-gold text-brand-cream" />
            <input type="email" placeholder="Email Address" className="w-full bg-brand-black border border-brand-cream/10 p-4 outline-none focus:border-brand-gold text-brand-cream" />
          </div>
          <select className="w-full bg-brand-black border border-brand-cream/10 p-4 outline-none focus:border-brand-gold text-brand-cream appearance-none">
            <option>General Inquiry</option>
            <option>Ticketing Issue</option>
            <option>Media Accreditation</option>
            <option>Artist Management</option>
          </select>
          <textarea rows={6} placeholder="Your Message" className="w-full bg-brand-black border border-brand-cream/10 p-4 outline-none focus:border-brand-gold text-brand-cream resize-none"></textarea>
          <button className="w-full py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
