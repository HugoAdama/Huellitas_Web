import type { SiteConfig, ContactChannel } from '../types';

export const siteConfig: SiteConfig = {
  name: 'Huellitas',
  title: 'Huellitas | Veterinaria',
  description: 'Atención veterinaria cercana para cuidar la salud y el bienestar de tu mascota en Lima, Perú.',
  topline: {
    highlight: 'Atención para perros y gatos',
    text: 'Consultas con cita previa'
  },
  contact: {
    whatsappUrl: 'https://wa.me/51999999999?text=Hola%20Huellitas,%20deseo%20agendar%20una%20cita%20para%20mi%20mascota',
    whatsappNumber: '+51 999 999 999',
    address: 'Av. Las Palmeras 450, Miraflores, Lima',
    hours: 'Lun a Sáb: 8:30 am - 7:30 pm',
    socials: 'Instagram · Facebook'
  }
};

export const contactChannels: ContactChannel[] = [
  {
    label: 'Dirección',
    value: siteConfig.contact.address,
    icon: 'map-pin',
    href: 'https://maps.google.com'
  },
  {
    label: 'Horario',
    value: siteConfig.contact.hours,
    icon: 'clock'
  },
  {
    label: 'WhatsApp',
    value: siteConfig.contact.whatsappNumber,
    icon: 'whatsapp',
    href: siteConfig.contact.whatsappUrl
  },
  {
    label: 'Redes sociales',
    value: siteConfig.contact.socials,
    icon: 'camera',
    href: 'https://instagram.com'
  }
];

