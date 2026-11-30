export type ClassValue = string | false | null | undefined

/** Concatena clases de Tailwind sin añadir una dependencia extra. */
export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(' ')
}
