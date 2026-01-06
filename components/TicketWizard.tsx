
import React, { useState } from 'react';
import { TICKET_TIERS } from '../constants';
import { TicketTier } from '../types';

interface TicketWizardProps {
  onClose: () => void;
  initialTierId?: string;
}

enum WizardStep {
  Selection = 1,
  Details = 2,
  Review = 3,
  Payment = 4,
  Success = 5
}

const TicketWizard: React.FC<TicketWizardProps> = ({ onClose, initialTierId }) => {
  const [step, setStep] = useState<WizardStep>(WizardStep.Selection);
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(
    TICKET_TIERS.find(t => t.id === initialTierId) || null
  );
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const totalAmount = selectedTier 
    ? parseInt(selectedTier.price.replace(/[^0-9]/g, '')) * quantity 
    : 0;

  const formattedTotal = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(totalAmount);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-12">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
            step === i ? 'bg-brand-gold text-brand-black scale-110' : 
            step > i ? 'bg-brand-gold/40 text-brand-gold' : 'bg-brand-charcoal text-brand-cream/30 border border-brand-cream/10'
          }`}>
            {step > i ? '✓' : i}
          </div>
          {i < 4 && (
            <div className={`h-[1px] flex-1 mx-4 ${step > i ? 'bg-brand-gold/40' : 'bg-brand-cream/10'}`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 bg-brand-black/90 backdrop-blur-md">
      <div className="w-full max-w-2xl bg-brand-charcoal border border-brand-gold/20 p-8 md:p-12 relative overflow-y-auto max-h-[90vh]">
        {step !== WizardStep.Success && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-brand-cream/40 hover:text-brand-gold transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}

        {step !== WizardStep.Success && renderStepIndicator()}

        {/* Step 1: Selection */}
        {step === WizardStep.Selection && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif font-bold gold-gradient mb-8 uppercase tracking-tight">Select Your Access</h2>
            <div className="space-y-4 mb-8">
              {TICKET_TIERS.map(tier => (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTier(tier)}
                  className={`w-full text-left p-4 border transition-all ${
                    selectedTier?.id === tier.id ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-cream/10 hover:border-brand-gold/40'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-brand-cream uppercase text-sm tracking-widest">{tier.name}</p>
                      <p className="text-brand-gold font-serif">{tier.price}</p>
                    </div>
                    {selectedTier?.id === tier.id && <div className="w-3 h-3 bg-brand-gold rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
            {selectedTier && (
              <div className="flex items-center justify-between p-4 bg-brand-black/40 mb-8 border border-brand-cream/5">
                <span className="text-xs uppercase tracking-widest font-bold text-brand-cream/60">Quantity</span>
                <div className="flex items-center space-x-6">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-2xl text-brand-gold">-</button>
                  <span className="text-xl font-bold font-serif">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="text-2xl text-brand-gold">+</button>
                </div>
              </div>
            )}
            <button 
              disabled={!selectedTier}
              onClick={nextStep}
              className="w-full py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm disabled:opacity-30"
            >
              Continue to Details
            </button>
          </div>
        )}

        {/* Step 2: Details */}
        {step === WizardStep.Details && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif font-bold gold-gradient mb-2 uppercase tracking-tight">Attendee Information</h2>
            <p className="text-brand-cream/40 text-sm mb-8 italic">Tickets will be delivered to this email address.</p>
            <div className="space-y-6 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-4 text-brand-cream outline-none focus:border-brand-gold" 
                  placeholder="e.g. Chinedu Okafor" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-brand-black border border-brand-cream/10 p-4 text-brand-cream outline-none focus:border-brand-gold" 
                  placeholder="name@example.com" 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={prevStep} className="py-5 border border-brand-gold text-brand-gold font-black uppercase tracking-widest text-sm">Back</button>
              <button 
                disabled={!formData.name || !formData.email}
                onClick={nextStep}
                className="py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm disabled:opacity-30"
              >
                Review Order
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === WizardStep.Review && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif font-bold gold-gradient mb-8 uppercase tracking-tight">Order Review</h2>
            <div className="bg-brand-black/40 border border-brand-gold/10 p-6 space-y-4 mb-8">
              <div className="flex justify-between border-b border-brand-cream/5 pb-4">
                <span className="text-brand-cream/60">Ticket Tier</span>
                <span className="font-bold text-brand-gold uppercase">{selectedTier?.name}</span>
              </div>
              <div className="flex justify-between border-b border-brand-cream/5 pb-4">
                <span className="text-brand-cream/60">Quantity</span>
                <span className="font-bold">{quantity}</span>
              </div>
              <div className="flex justify-between border-b border-brand-cream/5 pb-4">
                <span className="text-brand-cream/60">Attendee</span>
                <span className="font-bold">{formData.name}</span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-xl font-serif font-bold uppercase">Total</span>
                <span className="text-xl font-serif font-bold text-brand-gold">{formattedTotal}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={prevStep} className="py-5 border border-brand-gold text-brand-gold font-black uppercase tracking-widest text-sm">Back</button>
              <button onClick={nextStep} className="py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm">Pay Now</button>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === WizardStep.Payment && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif font-bold gold-gradient mb-8 uppercase tracking-tight">Checkout</h2>
            <p className="text-brand-cream/60 mb-8 italic">Choose your preferred payment method to secure your spot.</p>
            <div className="grid grid-cols-1 gap-4 mb-12">
              <button onClick={nextStep} className="flex items-center justify-between p-6 border border-brand-cream/10 hover:border-brand-gold transition-all bg-brand-black/40">
                <span className="font-bold uppercase tracking-widest text-sm">Pay with Card / Bank</span>
                <div className="flex space-x-2">
                  <div className="w-8 h-5 bg-brand-cream/10 rounded" />
                  <div className="w-8 h-5 bg-brand-cream/10 rounded" />
                </div>
              </button>
              <button onClick={nextStep} className="flex items-center justify-between p-6 border border-brand-cream/10 hover:border-brand-gold transition-all bg-brand-black/40">
                <span className="font-bold uppercase tracking-widest text-sm">USSD Transfer</span>
                <span className="text-xs text-brand-gold">*123# ...</span>
              </button>
            </div>
            <button onClick={prevStep} className="w-full py-4 text-brand-cream/40 text-xs uppercase tracking-widest font-bold hover:text-brand-gold">Cancel Transaction</button>
          </div>
        )}

        {/* Step 5: Success */}
        {step === WizardStep.Success && (
          <div className="text-center animate-in zoom-in duration-500 py-10">
            <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              <svg className="w-10 h-10 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-4xl font-serif font-black gold-gradient mb-4 uppercase tracking-tighter">Purchase Confirmed</h2>
            <p className="text-brand-cream/60 max-w-sm mx-auto mb-12 leading-relaxed italic">
              Welcome to the Gold Standard, {formData.name.split(' ')[0]}. Your digital pass has been sent to {formData.email}.
            </p>
            <div className="space-y-4">
              <button className="w-full py-5 bg-brand-gold text-brand-black font-black uppercase tracking-widest text-sm shadow-xl">Download E-Ticket</button>
              <button onClick={onClose} className="w-full py-5 border border-brand-cream/10 text-brand-cream/60 font-bold uppercase tracking-widest text-sm hover:border-brand-gold/40 hover:text-brand-gold transition-all">Back to Website</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketWizard;
