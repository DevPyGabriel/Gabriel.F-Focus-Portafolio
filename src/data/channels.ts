import { profile, whatsappUrl } from '@/data/profile'
import type { Channel } from '@/types'

export const channels: Channel[] = [
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Conversemos sobre tu idea y lo que necesitas para empezar.',
    action: 'Iniciar conversación',
    href: whatsappUrl,
    icon: '/assets/whatsapp.svg',
  },
  {
    id: 'gmail',
    title: 'Gmail',
    description: 'Cuéntame el alcance de tu proyecto y comparte tus referencias.',
    action: 'Enviar un correo',
    href: `mailto:${profile.email}`,
    icon: '/assets/gmail.svg',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    description: 'Conoce mi experiencia y conectemos a nivel profesional.',
    action: 'Ver perfil profesional',
    href: profile.linkedin,
    icon: '/assets/linkedin.svg',
  },
  {
    id: 'github',
    title: 'GitHub',
    description: 'Explora mis repositorios y cómo construyo soluciones web.',
    action: 'Explorar repositorios',
    href: profile.github,
    icon: '/assets/github.svg',
  },
]
