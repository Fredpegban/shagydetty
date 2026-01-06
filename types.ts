
export interface TicketTier {
  id: string;
  name: string;
  price: string;
  benefits: string[];
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SponsorTier {
  name: string;
  benefits: string[];
  cta: string;
}

export enum Page {
  Home = 'home',
  Lineup = 'lineup',
  Experience = 'experience',
  Tickets = 'tickets',
  Sponsors = 'sponsors',
  FAQ = 'faq',
  Contact = 'contact'
}
