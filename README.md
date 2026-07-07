# Portfolio — Álvaro Gil Arjona

Portfolio personal bilingüe (ES/EN), construido con Next.js 16 (App Router), Tailwind CSS v4 y Framer Motion.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Despliegue en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. Entra en https://vercel.com/new e importa el repo.
3. Vercel detecta Next.js automáticamente — no hace falta configurar nada más.
4. Deploy.

## Estructura

- `app/page.tsx` — portfolio principal (single-page con scroll por anclas)
- `app/fixedgap/page.tsx` — página dedicada de FixedGap (URL compartible: `/fixedgap`)
- `components/` — todas las secciones (Hero, About, Experience, Achievements, Education, Skills, Contact)
- `components/fixedgap/` — secciones específicas de la página de FixedGap
- `lib/i18n/dictionaries.ts` — todo el contenido en español e inglés (edítalo aquí para cambiar textos)
- `lib/i18n/LanguageContext.tsx` — lógica del toggle de idioma (persistido en localStorage)
- `components/LandmarkNetwork.tsx` — el elemento visual de firma (red de nodos animada, inspirada en el tracking por computer vision de FixedGap)

## Personalización rápida

- **Textos:** todo vive en `lib/i18n/dictionaries.ts`, separado por `es` y `en`.
- **Colores:** variables en `app/globals.css` (`--accent`, `--coral`, `--background`, etc.).
- **Email / LinkedIn:** edita los links en `components/Contact.tsx`.
- **Contenido de FixedGap:** amplíalo en `dictionaries.ts` bajo `fixedgapPage` y en los componentes de `components/fixedgap/`.
