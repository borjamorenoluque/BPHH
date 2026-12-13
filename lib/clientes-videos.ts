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
  { nombre: "Clínicas Ávila", logo: "/clientes/clinicas-avila.png" },
  { nombre: "Holcim", logo: "/clientes/holcim.svg" },
  { nombre: "Discesur", logo: "/clientes/discesur.svg" },
  { nombre: "Chipfy", logo: "/clientes/chipfy.png" },
  { nombre: "Macco Robotics", logo: "/clientes/macco-robotics.png" },
  { nombre: "Asian House", logo: "/clientes/asian-house.png" },
  { nombre: "Magna General Contractors", logo: "/clientes/magna-general-contractors.png" },
  { nombre: "IberianHub", logo: "/clientes/iberianhub.svg" },
  { nombre: "Sensia", logo: "/clientes/sensia.png" },
  { nombre: "Ibersys", logo: "/clientes/ibersys.png" },
  { nombre: "Fagor", logo: "/clientes/fagor.png" },
  { nombre: "6TL - Digi Process", logo: "/clientes/6tl-digi-process.png" },
  { nombre: "Clínica San Rafael", logo: "/clientes/clinica-san-rafael.svg" },
  { nombre: "Envira", logo: "/clientes/envira.png" },
  { nombre: "Eigo", logo: "/clientes/eigo.png" },
  { nombre: "Docplanner", logo: "/clientes/docplanner.svg" },
  { nombre: "Cuerva", logo: "/clientes/cuerva.svg" },
  { nombre: "Hardis", logo: "/clientes/hardis.png" },
  { nombre: "Allianz", logo: "/clientes/allianz.png" },
  { nombre: "IFMA España", logo: "/clientes/ifma-espana.png" },
  { nombre: "Innova IRV", logo: "/clientes/innova-irv.svg" },
  { nombre: "Jungle", logo: "/clientes/jungle.svg" },
  { nombre: "1907 Hoteles Group", logo: "/clientes/1907-hoteles-group.png" },
  { nombre: "Uniteco", logo: "/clientes/uniteco.png" },
  { nombre: "Nanusens", logo: "/clientes/nanusens.png" },
  { nombre: "GSE", logo: "/clientes/gse.png" },
  { nombre: "Synthara", logo: "/clientes/synthara.png" },
  { nombre: "CSP Spain", logo: "/clientes/csp-spain.png" },
  { nombre: "Kronos", logo: "/clientes/kronos.png" },
  { nombre: "Nexthink", logo: "/clientes/nexthink.png" },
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
