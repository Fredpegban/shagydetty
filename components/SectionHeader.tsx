
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-4xl md:text-6xl font-serif font-bold gold-gradient mb-4 uppercase tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-brand-cream/60 text-lg md:text-xl max-w-2xl mx-auto md:mx-0 font-light leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-1 w-24 bg-brand-gold ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
};

export default SectionHeader;
