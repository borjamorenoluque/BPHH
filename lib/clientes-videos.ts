/**
 * Clientes y vídeos de la home — edita SOLO este archivo.
 *
 * Cómo añadir un cliente (3 pasos):
 *   1. Copia una línea de CLIENTES y cambia el nombre.
 *   2. Si tienes logo, guárdalo en public/clientes/ y pon logo: "/clientes/mi-logo.png".
 *      Sin logo se muestra el nombre en texto, que también queda bien.
 *   3. Borra esEjemplo: true. Guarda y listo.
 *
 * Cómo añadir un vídeo (3 pasos):
 *   1. Copia un bloque de VIDEOS y cambia título y descripción.
 *   2. Pega la URL: YouTube, Vimeo o un .mp4 (en public/videos/ → "/videos/mi-video.mp4").
 *   3. Borra esEjemplo: true. Guarda y listo.
 *
 * Los elementos con esEjemplo: true se muestran con una etiqueta "Ejemplo"
 * para que veas cómo quedará la sección. Sustitúyelos por datos reales
 * antes de publicar; no dejes clientes ni vídeos de ejemplo en producción.
 */

export type Cliente = {
  nombre: string;
  /** Ruta del logo dentro de public/, p. ej. "/clientes/acme.png". Opcional. */
  logo?: string;
  /** Sector o dato breve, p. ej. "Fintech · Madrid". Opcional. */
  sector?: string;
  /** true = tarjeta de ejemplo, no es un cliente real. */
  esEjemplo?: boolean;
};

export type Video = {
  titulo: string;
  descripcion?: string;
  /** URL de YouTube/Vimeo o ruta .mp4 en public/. Vacío = tarjeta de ejemplo. */
  url?: string;
  /** Miniatura opcional en public/, p. ej. "/videos/portada.jpg". */
  miniatura?: string;
  esEjemplo?: boolean;
};

export const CLIENTES: Cliente[] = [
  { nombre: "Cliente de ejemplo 1", sector: "Sector · Ciudad", esEjemplo: true },
  { nombre: "Cliente de ejemplo 2", sector: "Sector · Ciudad", esEjemplo: true },
  { nombre: "Cliente de ejemplo 3", sector: "Sector · Ciudad", esEjemplo: true },
  { nombre: "Cliente de ejemplo 4", sector: "Sector · Ciudad", esEjemplo: true },
  { nombre: "Cliente de ejemplo 5", sector: "Sector · Ciudad", esEjemplo: true },
  { nombre: "Cliente de ejemplo 6", sector: "Sector · Ciudad", esEjemplo: true },
  // Ejemplo real (descomenta y adapta):
  // { nombre: "Nombre de la empresa", logo: "/clientes/empresa.png", sector: "Fintech" },
];

export const VIDEOS: Video[] = [
  {
    titulo: "Vídeo de ejemplo: cómo trabajamos",
    descripcion: "Sustituye esta tarjeta por un vídeo real en lib/clientes-videos.ts.",
    esEjemplo: true,
  },
  {
    titulo: "Vídeo de ejemplo: un caso de éxito",
    descripcion: "Pega aquí la URL de YouTube o Vimeo y borra esEjemplo.",
    esEjemplo: true,
  },
  {
    titulo: "Vídeo de ejemplo: testimonio de cliente",
    descripcion: "También vale un archivo .mp4 guardado en public/videos/.",
    esEjemplo: true,
  },
  // Ejemplo real (descomenta y adapta):
  // { titulo: "Así contratamos en 21 días", descripcion: "...", url: "https://www.youtube.com/watch?v=XXXX" },
];
