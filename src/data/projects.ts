import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'novadrive',
    title: 'Novadrive',
    category: 'Landing Page',
    year: 2026,
    description:
      'Un servicio de transporte que respondía tarde perdía clientes en WhatsApp. Diseñé una landing que informa al instante y capta cada cotización.',
    techStack: ['React', 'TS', 'Tailwind', 'GSAP'],
    image: '/assets/novadrive.webp',
    previewUrl: 'https://novadrive-ve.vercel.app/',
  },
  {
    id: 'streamhub',
    title: 'Streamhub',
    category: 'E-commerce',
    year: 2026,
    description:
      'Los clientes llegaban solo para preguntar precios y se iban. Creé un e-commerce con catálogo siempre actualizado y pedidos directos automatizados por WhatsApp.',
    techStack: ['shadcn', 'React', 'Tailwind', 'TS'],
    image: '/assets/streamhub.webp',
    previewUrl: 'https://streamhubservices.vercel.app/',
  },
  {
    id: 'novadrive-dashboard',
    title: 'Novadrive Dashboard',
    category: 'Panel',
    year: 2026,
    description:
      'Cobros confusos y pagos sin seguimiento generaban pérdidas. Diseñé un dashboard que muestra el estado de cada cliente y lo recuerda por correo de forma automática.',
    techStack: ['Supabase', 'React', 'Tailwind', 'shadcn'],
    image: '/assets/novadrive-dashboard.webp',
  },
]
