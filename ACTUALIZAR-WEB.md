# Cómo actualizar la web de Botic Partners

Guía breve para cambiar textos y contenido sin tocar el diseño.
La web es Next.js (carpeta `app/`), se despliega en Vercel desde GitHub:
cada cambio fusionado a `main` se publica solo. Trabaja siempre en una rama
aparte y revisa la URL de vista previa de Vercel antes de fusionar.

## ⚠️ No tocar: vacantes (careers)

La sección de vacantes está conectada a un CMS y a SharePoint. No edites:

- `app/careers/**`
- `app/api/careers.ts`
- `app/components/application-modal.tsx` (modal de aplicación a vacantes)
- `lib/resolveMediaUrl.ts`

Si un cambio global (cabecera, pie, estilos) pudiera afectar a vacantes,
hazlo de forma compatible y comprueba en la vista previa que `/careers`
sigue cargando las ofertas igual que antes.

## Dónde está cada texto

Casi todos los textos viven en un solo archivo, en español e inglés:
**`lib/i18n/translations.ts`** (bloque `es:` y bloque `en:`).
Edita siempre las dos versiones para que la web quede coherente.

| Sección de la home | Clave en `translations.ts` | Componente |
|---|---|---|
| Hero (titular, subtítulo, botones) | `home.hero` | `app/components/Hero.tsx` |
| Servicios (3 tarjetas) | `coreServices` | `app/components/CoreServicesSection.tsx` |
| Banner demo de talento | `talentDemoBanner` | `app/components/banerTalent.tsx` |
| Proceso de reclutamiento (4 pasos) | `recruitment` | `app/components/RecruitmentTimeline.tsx` |
| Industrias | `industries` | `app/components/Industries.tsx` |
| Scouting estratégico | `services.partnerships` | `app/components/PartnershipsSection.tsx` |
| Clientes y vídeos | `clientesVideos` (título) + datos en `lib/clientes-videos.ts` | `app/components/ClientesVideos.tsx` |
| Sobre nosotros (fundador) | texto en el propio componente | `app/components/AboutUs.tsx` |
| Reseñas Trustpilot | lista `reviews` en el componente | `app/components/TrustpilotReviews.tsx` |
| Contacto | `contact` | `app/components/ContactForm.tsx` |
| Cabecera / pie | `nav`, `header`, `footer` | `app/components/Header.tsx`, `Footer.tsx` |

Notas:

- Las cifras de industrias (placements, companies, retention) y sus
  etiquetas están en `app/components/Industries.tsx`, no en traducciones.
- Las reseñas se añaden editando la lista `reviews` de
  `TrustpilotReviews.tsx` (nombre, empresa, avatar en `public/avatars/`,
  valoración, fecha y texto). No inventes reseñas: copia las de Trustpilot.
- El orden de las secciones de la home está en `app/page.tsx`.

## Diseño

- Colores y tipografía: `tailwind.config.ts` (color de marca
  `boticPurple: #4251f0`) y `app/globals.css`.
- Animaciones: Framer Motion (`framer-motion`, ya instalado), con
  `whileInView` para aparecer al hacer scroll.
- No hace falta añadir dependencias para cambios de texto o de estilo.

## Publicar un cambio

1. Crea una rama desde `main` y haz el cambio.
2. Comprueba en local: `npm ci` (solo la primera vez) y `npm run build`.
3. Sube la rama a GitHub; Vercel genera una URL de vista previa.
4. Revisa la vista previa (incluido que `/careers` sigue funcionando).
5. Fusiona a `main` y Vercel despliega en boticpartners.com.

## Clientes y vídeos (sección nueva)

Los datos viven en **`lib/clientes-videos.ts`**; no hace falta tocar el
componente. La sección sale con tarjetas marcadas "Ejemplo" hasta que
pongas datos reales: sustitúyelas antes de publicar.

Añadir un cliente:

1. Copia una línea de `CLIENTES` y cambia el nombre.
2. Logo opcional: guárdalo en `public/clientes/` y pon
   `logo: "/clientes/mi-logo.png"`. Sin logo se muestra el nombre.
3. Borra `esEjemplo: true`.

Añadir un vídeo:

1. Copia un bloque de `VIDEOS` y cambia título y descripción.
2. Pega la URL de YouTube o Vimeo, o un `.mp4` en `public/videos/`
   (`url: "/videos/mi-video.mp4"`).
3. Borra `esEjemplo: true`.

El título de la sección se cambia en `lib/i18n/translations.ts`,
clave `clientesVideos`, en español e inglés.
