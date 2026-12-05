import type { ServiceItem } from '../types';
import consultaImg from '../assets/images/servicio-consulta.jpg';
import vacunacionImg from '../assets/images/servicio-vacunacion.jpg';
import banoImg from '../assets/images/servicio-bano.jpg';
import espacioImg from '../assets/images/clinica-espacio.jpg';

export const servicesData: ServiceItem[] = [
  {
    id: 'consulta',
    tag: 'Medicina general',
    title: 'Consulta veterinaria',
    description: 'Revisión completa, auscultación tranquila y orientación clara para cuidar su salud en cada etapa.',
    icon: 'stethoscope',
    image: consultaImg,
    imageAlt: 'Veterinaria revisando con estetoscopio a un perro tranquilo sobre la mesa de consulta'
  },
  {
    id: 'vacunacion',
    tag: 'Prevención',
    title: 'Vacunación y control',
    description: 'Esquemas de prevención y seguimiento personalizados con manejo respetuoso y sin estrés.',
    icon: 'vaccine',
    image: vacunacionImg,
    imageAlt: 'Veterinaria acariciando y calmando a un gatito envuelto en una toalla crema durante su control'
  },
  {
    id: 'bano',
    tag: 'Bienestar',
    title: 'Baño y cuidado',
    description: 'Higiene suave, secado cuidadoso y productos seleccionados para que salga cómodo y relajado.',
    icon: 'bath',
    image: banoImg,
    imageAlt: 'Perro recién bañado envuelto en una toalla crema siendo secado con cariño en un spa veterinario luminoso'
  },
  {
    id: 'preventiva',
    tag: 'Acompañamiento',
    title: 'Orientación preventiva',
    description: 'Recomendaciones prácticas de nutrición, rutina y bienestar en un espacio pensado para su calma.',
    icon: 'shield-heart',
    image: espacioImg,
    imageAlt: 'Sala de espera tranquila y luminosa con madera natural, plantas y un perro descansando junto a su tutora'
  }
];
