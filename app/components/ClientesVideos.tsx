"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CLIENTES, VIDEOS, type Video } from "@/lib/clientes-videos";

function embedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

function VideoCard({ video, index }: { video: Video; index: number }) {
  const { t } = useLanguage();
  const embed = video.url ? embedUrl(video.url) : null;
  const isMp4 = !!video.url && /\.mp4(\?.*)?$/i.test(video.url);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video w-full bg-[#1A1A2E]">
        {embed ? (
          <iframe
            src={embed}
            title={video.titulo}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : isMp4 ? (
          <video
            src={video.url}
            poster={video.miniatura}
            controls
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A1A2E] to-boticPurple text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40">
              <Play className="h-6 w-6 fill-current" aria-hidden />
            </span>
            <span className="text-sm text-white/80">{t("clientesVideos.videoPlaceholder")}</span>
          </div>
        )}
        {video.esEjemplo && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-amber-950">
            {t("clientesVideos.exampleBadge")}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900">{video.titulo}</h3>
        {video.descripcion && <p className="mt-1 text-sm text-slate-600">{video.descripcion}</p>}
      </div>
    </motion.article>
  );
}

export default function ClientesVideos() {
  const { t } = useLanguage();
  if (CLIENTES.length === 0 && VIDEOS.length === 0) return null;

  return (
    <section id="clientes" className="scroll-mt-20 bg-slate-50 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="botic-eyebrow text-boticPurple">{t("clientesVideos.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {t("clientesVideos.title")}
          </h2>
          <p className="mt-3 text-slate-600">{t("clientesVideos.subtitle")}</p>
        </motion.div>

        {CLIENTES.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTES.map((cliente, i) => (
              <motion.div
                key={`${cliente.nombre}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl bg-white px-3 py-4 text-center ring-1 ring-slate-200 transition hover:ring-boticPurple/50"
              >
                {cliente.esEjemplo && (
                  <span className="absolute right-2 top-2 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                    {t("clientesVideos.exampleBadge")}
                  </span>
                )}
                {cliente.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cliente.logo} alt={cliente.nombre} className="max-h-12 w-auto object-contain" />
                ) : (
                  <span className="font-semibold text-slate-700">{cliente.nombre}</span>
                )}
                {cliente.sector && <span className="text-xs text-slate-500">{cliente.sector}</span>}
              </motion.div>
            ))}
          </div>
        )}

        {VIDEOS.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video, i) => (
              <VideoCard key={`${video.titulo}-${i}`} video={video} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
