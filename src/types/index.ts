export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'stethoscope' | 'vaccine' | 'bath' | 'shield-heart';
}

export interface BookingStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  icon: 'map-pin' | 'clock' | 'whatsapp' | 'camera';
  href?: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  topline: {
    highlight: string;
    text: string;
  };
  contact: {
    whatsappUrl: string;
    whatsappNumber: string;
    address: string;
    hours: string;
    socials: string;
  };
}

