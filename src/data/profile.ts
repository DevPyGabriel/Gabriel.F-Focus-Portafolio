export const profile = {
  brand: 'FOCUS',
  tagline: ['Diseño UI/UX y desarrollo web.', 'Ideas claras. Experiencias con foco.'],
  email: 'gabriel.co.fernandez@gmail.com',
  whatsapp: '+58 424 6734897',
  whatsappMessage:
    'Hola Gabriel, vi tu portafolio y me gustaría conversar sobre un proyecto web. ¿Podemos hablar?',
  github: 'https://github.com/DevPyGabriel',
  linkedin: 'https://www.linkedin.com/in/gabriel-co-fernandez',
  cv: '/assets/CV_Gabriel_Fernandez.pdf',
} as const

const whatsappPhone = profile.whatsapp.replace(/\D/g, '')

export const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
  profile.whatsappMessage,
)}`
