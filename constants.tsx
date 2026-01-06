
import React from 'react';
import { TicketTier, FAQItem, SponsorTier } from './types';

export const BRAND_NAME = "SHAGY DETTY DECEMBER";
export const VENUE = "Ogun State Stadium, Sagamu Town";
export const CAPACITY = "50,000 Capacity";

export const SEO_DATA = {
  home: {
    title: "SHAGY DETTY DECEMBER | Sagamu's Premier Concert Experience",
    description: "The gold standard of Nigerian concerts. Join 50,000 people for an elite night of A-list artists, comedy, and premium vibes in Sagamu.",
    keywords: ["Sagamu concert", "Detty December Nigeria", "Ogun State event", "Nigerian music festival", "Shagy December"]
  },
  tickets: {
    title: "Tickets | SHAGY DETTY DECEMBER",
    description: "Secure your spot at the biggest event in Ogun State. From Regular to VVIP Tables, choose your level of luxury.",
    keywords: ["buy concert tickets", "VIP tickets Nigeria", "Shagy tickets price"]
  }
};

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'regular',
    name: 'Regular',
    price: '₦50,000',
    benefits: ['Main arena access', 'Standard standing zone', 'Official merchandise access', 'Professional security']
  },
  {
    id: 'vip',
    name: 'VIP',
    price: '₦150,000',
    benefits: ['Fast-track entry', 'Elevated VIP lounge', 'Reserved standing area', 'Private bar access', 'Dedicated restrooms'],
    isPopular: true
  },
  {
    id: 'vvip',
    name: 'VVIP',
    price: '₦500,000',
    benefits: ['Backstage access (Limited)', 'Front-row viewing zone', 'Complimentary welcome drinks', 'Concierge support', 'Premium catering zone access']
  },
  {
    id: 'gold-table',
    name: 'Gold Table',
    price: '₦2,500,000',
    benefits: ['Reserved table for 10', 'Premium spirit bottles', 'Personalized table service', 'VIP parking pass', 'Official event plaque']
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Is the venue secure?",
    answer: "Absolutely. We have partnered with top-tier private security firms and official state law enforcement to ensure a safe, zero-tolerance environment for all 50,000 attendees."
  },
  {
    question: "Are there age restrictions?",
    answer: "Shagy Detty December is an 18+ event. Valid government-issued ID is required for entry."
  },
  {
    question: "Can I upgrade my ticket?",
    answer: "Yes, upgrades are available subject to availability. Please visit our 'Manage Booking' portal or contact our concierge team."
  },
  {
    question: "Is parking provided?",
    answer: "Reserved parking is available for VIP, VVIP, and Table guests. General parking is located in designated zones surrounding the stadium with shuttle support."
  }
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    name: "Gold Sponsor",
    benefits: ["Logo on all digital assets", "2x VVIP passes", "Exhibition booth space", "Social media mentions"],
    cta: "Request Deck"
  },
  {
    name: "Platinum Partner",
    benefits: ["Premium stage branding", "Dedicated brand activation zone", "10x VIP passes", "TV/Radio spot mentions"],
    cta: "Request Deck"
  },
  {
    name: "Headline Title Sponsor",
    benefits: ["Event naming rights", "Exclusive hospitality suite", "Custom main-stage integration", "Integrated marketing campaign"],
    cta: "Inquire Directly"
  }
];

export const HERO_VARIANTS = {
  headlines: [
    "50,000 Souls. One Rhythm. The Gold Standard.",
    "The December Standard Has Arrived.",
    "Sagamu's Biggest Stage. Your Greatest Night."
  ],
  subheadlines: [
    "Experience the pinnacle of Nigerian entertainment at the Ogun State Stadium. A-list artists, elite vibes, zero compromises.",
    "Join the diaspora and locals for a curated night of rhythm, comedy, and high-energy luxury.",
    "Where Sagamu meets the world. Witness the evolution of Detty December."
  ]
};

export const BRAND_VOICE_GUIDE = [
  "Use 'we' and 'us' to build a community feel, but maintain authority.",
  "Avoid slang overload; use 'vibe' and 'energy' sparingly and intentionally.",
  "Focus on 'Premium', 'Elite', and 'Seamless' experiences.",
  "Punchy short sentences for impact.",
  "Do not overpromise; keep benefits realistic and high-value.",
  "Emphasize safety and trust signals.",
  "Use high-contrast language (e.g., 'Dark Sky, Gold Lights').",
  "Write for an aspirational audience that values convenience over price."
];
