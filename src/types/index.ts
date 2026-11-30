export type Project = {
  id: string
  title: string
  category: string
  year: number
  description: string
  techStack: string[]
  /** Imagen opcional; recomendación: exportar en 16:10 (por ejemplo 1600×1000). */
  image?: string
  /** Usa contain para capturas verticales de móvil y evita recortarlas. */
  imageFit?: 'cover' | 'contain'
  /** Link opcional al proyecto publicado. */
  previewUrl?: string
}

export type Service = {
  id: string
  index: string
  title: string[]
  benefit: string
  description: string
  href: string
}

export type FaqItem = {
  id: string
  index: string
  question: string
  answer: string
}

export type Channel = {
  id: string
  title: string
  description: string
  action: string
  href: string
  icon: string
}

export type NavLink = {
  label: string
  href: string
}
