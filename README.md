# Huellitas Veterinaria - Web en Astro

Sitio web moderno, rápido y accesible para la clínica veterinaria **Huellitas**, desarrollado con [Astro](https://astro.build).

## 🚀 Arquitectura del Proyecto

El proyecto está diseñado bajo una arquitectura modular y desacoplada para facilitar el mantenimiento y la escalabilidad del código:

```text
huellitas-web/
├── public/
│   ├── favicon.svg               # Favicon SVG temático
│   └── images/
│       ├── veterinaria-hero.webp       # Fotografía principal (hero)
│       └── veterinaria-consulta.webp   # Fotografía de consulta
├── src/
│   ├── types/                    # Tipos e interfaces TypeScript
│   │   └── index.ts              # NavItem, ServiceItem, BookingStep, FaqItem, etc.
│   ├── data/                     # Datos desacoplados de la UI
│   │   ├── site.ts               # Configuración general y canales de contacto
│   │   ├── navigation.ts         # Enlaces de navegación
│   │   ├── services.ts           # Servicios de la veterinaria
│   │   ├── steps.ts              # Pasos del proceso de reserva
│   │   └── faqs.ts               # Preguntas frecuentes
│   ├── styles/
│   │   └── global.css            # Tokens de diseño, fuentes y animaciones
│   ├── components/
│   │   ├── icons/                # Iconos 100% SVG (sin emojis)
│   │   │   ├── PawIcon.astro
│   │   │   ├── ArrowRightIcon.astro
│   │   │   ├── HeartIcon.astro
│   │   │   ├── CheckIcon.astro
│   │   │   ├── StethoscopeIcon.astro
│   │   │   ├── VaccineIcon.astro
│   │   │   ├── BathIcon.astro
│   │   │   ├── ShieldHeartIcon.astro
│   │   │   ├── MapPinIcon.astro
│   │   │   ├── ClockIcon.astro
│   │   │   ├── WhatsAppIcon.astro
│   │   │   └── CameraIcon.astro
│   │   ├── ui/                   # Componentes atómicos reutilizables
│   │   │   ├── Button.astro
│   │   │   ├── Eyebrow.astro
│   │   │   ├── SectionHeading.astro
│   │   │   └── ServiceCard.astro
│   │   └── sections/             # Secciones de la landing page
│   │       ├── Topline.astro
│   │       ├── Header.astro
│   │       ├── Hero.astro
│   │       ├── Services.astro
│   │       ├── About.astro
│   │       ├── BookingSteps.astro
│   │       ├── Faq.astro
│   │       ├── Contact.astro
│   │       ├── Footer.astro
│   │       └── MobileCta.astro
│   ├── layouts/
│   │   └── Layout.astro          # Layout base, metadatos SEO y scripts de animación
│   └── pages/
│       └── index.astro           # Página principal
```

## ✨ Características Principales

1. **Cero Emojis / Iconografía SVG Pura**: Todos los iconos decorativos y de contenido (huellas, pines de dirección, reloj de horarios, WhatsApp, cámara para redes sociales, checkmarks) son componentes SVG limpios, accesibles y con soporte para tamaño y color dinámico.
2. **Imágenes Acordes**: Reemplazo de los placeholders por fotografías optimizadas en formato WebP que reflejan el cuidado veterinario cercano y profesional de perros y gatos.
3. **Mantenibilidad y Tipado Estricto**: Todo el contenido dinámico (servicios, preguntas frecuentes, pasos, datos de contacto) se edita fácilmente en la carpeta `src/data/` sin tocar el maquetado.
4. **Accesibilidad y Rendimiento**: Soporte de `prefers-reduced-motion`, etiquetas semánticas HTML5, `loading="lazy"`, `decoding="async"`, y `fetchpriority="high"` para el LCP.

## 🛠️ Comandos de Desarrollo

```bash
# Iniciar el servidor de desarrollo en segundo plano (siguiendo las pautas del proyecto):
astro dev --background

# Ver estado del servidor:
astro dev status

# Ver logs del servidor:
astro dev logs

# Detener el servidor:
astro dev stop

# Verificar tipos y diagnósticos:
npm run build
# o bien
npx astro check
```
