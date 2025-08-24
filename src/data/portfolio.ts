// Información básica de la actriz
export const actressInfo = {
  name: "Victoria Robano",
  profession: "Actriz y creadora escénica ",
  email: "victoria@example.com",
  phone: "+34 612 345 678",
  location: "Madrid, España",
  agent: {
    name: "Maria García",
    agency: "TalentHub Agency",
    email: "maria@talenthub.com",
    phone: "+34 911 234 567"
  },
  social: {
    instagram: "https://instagram.com/vittoria_actress",
    twitter: "https://twitter.com/vittoria_act",
    linkedin: "https://linkedin.com/in/vittoria-martinez",
    imdb: "https://imdb.com/name/nm1234567"
  }
};

// Biografía y experiencia
export const biography = {
  short: "Actriz profesional con más de 8 años de experiencia en teatro, cine y televisión. Especializada en drama contemporáneo y comedia.",
  full: `Victoria Martinez es una actriz española con una sólida formación en artes escénicas y más de ocho años de experiencia profesional. 
  
  Formada en la Real Escuela Superior de Arte Dramático de Madrid, ha participado en numerosas producciones teatrales, cinematográficas y televisivas, destacando por su versatilidad y compromiso artístico.
  
  Su carrera abarca desde el teatro clásico hasta producciones contemporáneas, con especial reconocimiento en el género dramático y la comedia. Ha trabajado bajo la dirección de prestigiosos directores y ha colaborado con importantes productoras nacionales e internacionales.`,
  education: [
    {
      institution: "Real Escuela Superior de Arte Dramático",
      degree: "Grado en Arte Dramático",
      year: "2015-2019",
      location: "Madrid"
    },
    {
      institution: "Estudio de Actores",
      degree: "Técnica Meisner",
      year: "2020",
      location: "Barcelona"
    }
  ],
  skills: [
    "Interpretación teatral",
    "Técnica cinematográfica",
    "Improvisación",
    "Danza contemporánea",
    "Canto",
    "Esgrima escénica",
    "Acento británico",
    "Francés fluido"
  ]
};

// Portfolio de trabajos
export const portfolio = {
  cinema: [
    {
      title: "El Último Verano",
      director: "Carlos Mendez",
      year: 2023,
      role: "Protagonista - Ana",
      genre: "Drama",
      description: "Historia sobre la madurez y los recuerdos de juventud",
      image: "/src/assets/images/cinema/ultimo-verano.jpg",
      awards: ["Mejor Actriz - Festival de Cine de Málaga"]
    },
    {
      title: "Luces de Ciudad",
      director: "Elena Rodriguez",
      year: 2022,
      role: "Secundaria - Carmen",
      genre: "Comedia Dramática",
      description: "Comedia urbana sobre las relaciones modernas",
      image: "/src/assets/images/cinema/luces-ciudad.jpg"
    }
  ],
  television: [
    {
      title: "Hospital Central",
      network: "Antena 3",
      year: "2021-2022",
      role: "Dra. Patricia Vega",
      episodes: 24,
      description: "Drama médico de larga duración",
      image: "/src/assets/images/tv/hospital-central.jpg"
    },
    {
      title: "Misterios del Pasado",
      network: "Netflix",
      year: 2023,
      role: "Detective Laura",
      episodes: 8,
      description: "Serie de suspense e investigación",
      image: "/src/assets/images/tv/misterios-pasado.jpg"
    }
  ],
  theater: [
    {
      title: "La Casa de Bernarda Alba",
      playwright: "Federico García Lorca",
      theater: "Teatro Español",
      year: 2023,
      role: "Adela",
      director: "Miguel Narros",
      description: "Clásico del teatro español",
      image: "/src/assets/images/theater/bernarda-alba.jpg"
    },
    {
      title: "Hamlet",
      playwright: "William Shakespeare",
      theater: "Teatro de la Comedia",
      year: 2022,
      role: "Ofelia",
      director: "Ana Torrent",
      description: "Adaptación contemporánea del clásico",
      image: "/src/assets/images/theater/hamlet.jpg"
    }
  ]
};

// Testimonios y reseñas
export const testimonials = [
  {
    text: "Victoria aporta una intensidad y autenticidad únicas a cada personaje. Es una actriz comprometida y profesional.",
    author: "Carlos Mendez",
    role: "Director",
    project: "El Último Verano"
  },
  {
    text: "Su versatilidad y capacidad de adaptación la convierten en una actriz excepcional. Un placer trabajar con ella.",
    author: "Elena Rodriguez",
    role: "Directora",
    project: "Luces de Ciudad"
  },
  {
    text: "Victoria ha demostrado ser una actriz de gran talento y profesionalidad. Su interpretación de Adela fue extraordinaria.",
    author: "Miguel Narros",
    role: "Director Teatral",
    project: "La Casa de Bernarda Alba"
  }
];

// Información de contacto
export const contactInfo = {
  availability: "Disponible para nuevos proyectos",
  workingLocations: ["Madrid", "Barcelona", "Valencia", "Internacional"],
  languages: ["Español (nativo)", "Inglés (fluido)", "Francés (intermedio)"],
  specialSkills: [
    "Artes marciales básicas",
    "Conducción de motocicleta",
    "Natación",
    "Equitación"
  ]
}; 