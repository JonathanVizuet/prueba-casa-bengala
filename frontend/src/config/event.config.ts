export interface GalleryImage {
    url: string
    alt: string
  }

export const EVENT_CONFIG = {
    title: 'IA para la Alta Productividad en Software',
    subtitle: 'Descubre cómo la inteligencia artificial está transformando la forma en que los equipos de software construyen, revisan y entregan productos. (Prueba técnica para posición como desarrollador web en Casa Bengala.)',
    date: 'Viernes 25 de Abril, 2026',
    time: '10:00 AM — 2:00 PM (GMT-6)',
    format: 'Evento digital · Transmisión en vivo',
    description: 'Un espacio para CTOs, Tech Leads y equipos de ingeniería que quieren entender cómo aplicar IA de forma estratégica para multiplicar su productividad sin perder calidad ni control.',
  
    speakers: [
      {
        name: 'Ing. Ana Romero',
        role: 'Head of AI · FinTech MX',
        bio: 'Especialista en adopción de IA en equipos de desarrollo.',
      },
      {
        name: 'Lic. Isaac Navarrete',
        role: 'Staff Engineer · Scale-up LATAM',
        bio: 'Autor de herramientas open source para automatización con LLMs.',
      },
      {
        name: 'Alan Serrano',
        role: 'CTO · SaaS Empresa',
        bio: 'Lideró la transición de su equipo hacia workflows asistidos por IA.',
      },
    ],
  
    gallery: [
        {
          url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
          alt: 'Inteligencia artificial y desarrollo de software',
        },
        {
          url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
          alt: 'Equipo de ingeniería trabajando con IA',
        },
        {
          url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
          alt: 'Infraestructura tecnológica moderna',
        },
        {
          url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80',
          alt: 'Conferencia de tecnología',
        },
        {
          url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
          alt: 'Equipo de desarrollo colaborando',
        },
        {
          url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
          alt: 'Robótica e inteligencia artificial',
        },
      ],
  
    countdown: {
      durationMs: 10 * 60 * 1000,
      expirationMessage: 'El periodo de registro ha cerrado. ¡Nos vemos en el evento!',
    },
  
    registration: {
      successMessage: '¡Registro exitoso! Te esperamos el 25 de Abril.',
    },
  } as const