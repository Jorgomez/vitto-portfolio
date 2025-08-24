// ===== TIPOS PRINCIPALES DEL PORTFOLIO =====

// Información básica de la actriz
export interface ActressInfo {
  name: string;
  profession: string;
  email: string;
  phone: string;
  location: string;
  agent: {
    name: string;
    agency: string;
    email: string;
    phone: string;
  };
  social: {
    instagram: string;
    twitter: string;
    linkedin: string;
    imdb: string;
  };
}

// Biografía y formación
export interface Biography {
  short: string;
  full: string;
  education: Education[];
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  location: string;
}

// Trabajos en cine
export interface CinemaWork {
  title: string;
  director: string;
  year: number;
  role: string;
  genre: string;
  description: string;
  image: string;
  awards?: string[];
}

// Trabajos en televisión
export interface TelevisionWork {
  title: string;
  network: string;
  year: string;
  role: string;
  episodes: number;
  description: string;
  image: string;
}

// Trabajos en teatro
export interface TheaterWork {
  title: string;
  playwright: string;
  theater: string;
  year: number;
  role: string;
  director: string;
  description: string;
  image: string;
}

// Portfolio completo
export interface Portfolio {
  cinema: CinemaWork[];
  television: TelevisionWork[];
  theater: TheaterWork[];
}

// Testimonios
export interface Testimonial {
  text: string;
  author: string;
  role: string;
  project: string;
}

// Información de contacto
export interface ContactInfo {
  availability: string;
  workingLocations: string[];
  languages: string[];
  specialSkills: string[];
}

// ===== TIPOS PARA UI/COMPONENTES =====

// Props de navegación
export interface NavigationProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

// Props de galería
export interface GalleryProps {
  images: GalleryImage[];
  columns?: number;
  showLightbox?: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
}

// Props de formulario de contacto
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  projectType?: 'cinema' | 'television' | 'theater' | 'commercial' | 'other';
}

// ===== TIPOS UTILITARIOS =====

// Estados de carga
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Tamaños de componentes
export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl';

// Variantes de botones
export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline';

// Breakpoints
export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'large';

// ===== TIPOS PARA RUTAS =====

export interface RouteConfig {
  path: string;
  component: React.ComponentType;
  title: string;
  description?: string;
}

// ===== TIPOS PARA SEO =====

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
} 