// Rutas de navegación
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PORTFOLIO: '/portfolio',
  GALLERY: '/gallery',
  VIDEOS: '/videos',
  RESUME: '/resume',
  CONTACT: '/contact'
} as const;

// Elementos del menú de navegación
export const NAVIGATION_ITEMS = [
  { label: 'Inicio', path: ROUTES.HOME },
  { label: 'Sobre Mí', path: ROUTES.ABOUT },
  { label: 'Portfolio', path: ROUTES.PORTFOLIO },
  { label: 'Galería', path: ROUTES.GALLERY },
  { label: 'Videos', path: ROUTES.VIDEOS },
  { label: 'CV', path: ROUTES.RESUME },
  { label: 'Contacto', path: ROUTES.CONTACT }
] as const;

// Configuración de la aplicación
export const APP_CONFIG = {
  title: 'Victoria Martinez - Actriz Profesional',
  description: 'Portfolio oficial de Victoria Martinez, actriz profesional especializada en teatro, cine y televisión.',
  keywords: 'actriz, teatro, cine, televisión, Madrid, España',
  author: 'Victoria Martinez',
  siteUrl: 'https://victoria-martinez.com'
} as const;

// Breakpoints para responsive design
export const BREAKPOINTS = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  large: '1200px'
} as const;

// Configuración de animaciones
export const ANIMATION_CONFIG = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500
  },
  easing: {
    default: 'ease-in-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
} as const;

// Tipos para TypeScript
export type Route = typeof ROUTES[keyof typeof ROUTES];
export type NavigationItem = typeof NAVIGATION_ITEMS[number]; 