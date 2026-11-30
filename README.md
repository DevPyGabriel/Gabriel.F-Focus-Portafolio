# FOCUS — Portafolio web

Landing responsiva de FOCUS hecha con React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP y Lenis.

## Comandos

```bash
npm install
npm run dev        # servidor local
npm run typecheck  # revisión de tipos
npm run build      # build de producción en dist/
npm run preview    # previsualizar el build
```

Requiere Node `^20.19.0 || >=22.12.0`.

## Stack

| Tecnología | Uso |
| --- | --- |
| React 19 + TypeScript | UI y tipado |
| Vite 8 | Bundler y servidor de desarrollo |
| Tailwind CSS 4.3 | Estilos con `@tailwindcss/vite` |
| GSAP 3 + ScrollTrigger + SplitText | Animaciones de scroll y headings |
| @gsap/react | `useGSAP` con limpieza automática |
| Lenis | Smooth scroll sincronizado con GSAP |
| lucide-react | Icono de cierre del menú |
| Fontsource Variable | Stack Sans Headline y Stack Sans Notch |

## Estructura

```text
public/
├── assets/              # SVG locales usados por la UI
└── favicon.svg
src/
├── main.tsx             # entry point
├── App.tsx              # ReactLenis + composición de secciones
├── index.css            # Tailwind, fuentes, tokens y estilos globales
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Hero, Projects, Services, Faq, Contact
│   └── ui/              # Componentes reutilizables, MenuLink y ProjectModal
├── data/                # Contenido editable
├── hooks/               # useScrollReveal, useHeadingReveal
├── lib/                 # gsap.ts, cn.ts
└── types/               # Tipos compartidos
```

## Secciones e ids

| Sección | id | Enlace del navbar |
| --- | --- | --- |
| Hero | `#top` | `INICIO → #top` |
| Proyectos | `#proyectos` | `#proyectos` |
| Servicios | `#servicios` | `#servicios` |
| FAQ | `#faq` | `#faq` |
| Contacto | `#contacto` | `#contacto` |

## Contenido editable

- `src/data/profile.ts`: marca, email, GitHub, LinkedIn, WhatsApp y mensaje configurable de WhatsApp.
- `src/data/navigation.ts`: enlaces del menú.
- `src/data/channels.ts`: canales de contacto.
- `src/data/projects.ts`, `services.ts`, `faq.ts`: contenido de cada sección.

## Proyectos

Al hacer clic en una tarjeta se abre una modal con descripción, tech stack, autores y botón “Ver página” cuando `previewUrl` está disponible. La tarjeta incluye un icono de flecha en la esquina inferior derecha para señalar que es interactiva. La modal bloquea el scroll con Lenis, se cierra con `Escape` o haciendo clic fuera, y devuelve el foco a la tarjeta.

Las imágenes de proyecto usan `aspect-[16/10]`. Exporta las capturas a `1600×1000` o `1920×1200`; para apps móviles, coloca la captura vertical dentro de un canvas 16:10 y usa `imageFit: 'contain'` en `src/data/projects.ts` para evitar recortes.

## Animaciones

- `src/lib/gsap.ts` registra una sola vez `ScrollTrigger`, `SplitText` y `useGSAP`.
- `useHeadingReveal()` recorta cada línea del heading y la revela de abajo hacia arriba; recalcula líneas al cambiar el viewport o cargar fuentes.
- `Hero.tsx` usa una sola timeline para las líneas visibles y las acciones.
- `useScrollReveal()` anima bloques completos al entrar en viewport.
- Lenis se sincroniza con `gsap.ticker` y `ScrollTrigger` en `src/App.tsx`.
- Se respeta `prefers-reduced-motion`.

## Despliegue en Vercel

El repositorio incluye `vercel.json`:

- Framework: `vite`
- Build command: `npm run build`
- Output directory: `dist`

`node_modules` y `dist` están ignorados en `.gitignore`. Vercel instalará dependencias desde `package-lock.json` y generará `dist/` automáticamente.
