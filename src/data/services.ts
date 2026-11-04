import type { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'consulta',
    title: 'Consulta veterinaria',
    description: 'Revisión general y orientación para cuidar su salud.',
    icon: 'stethoscope'
  },
  {
    id: 'vacunacion',
    title: 'Vacunación',
    description: 'Prevención y seguimiento según su edad y evaluación.',
    icon: 'vaccine'
  },
  {
    id: 'bano',
    title: 'Baño y cuidado',
    description: 'Higiene y bienestar para que se sienta cómodo.',
    icon: 'bath'
  },
  {
    id: 'preventiva',
    title: 'Orientación preventiva',
    description: 'Recomendaciones prácticas para su cuidado diario.',
    icon: 'shield-heart'
  }
];

