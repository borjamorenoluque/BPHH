"use client"

import { useLanguage } from "@/lib/i18n/LanguageContext"
import Image from "next/image"

const TRUSTPILOT_URL = "https://es.trustpilot.com/review/boticpartners.com"
const RATING = 4.1

const reviews = [
  {
    name: "Rebeca Ayuso Álvarez",
    company: "KPMG España",
    avatar: "/avatars/ayuso.jpeg",
    rating: 5,
    date: "10 de marzo, 2026",
    title: "Todo ha ido muy bien",
    text: "Todo ha ido muy bien. Borja me ha aportado la cercanía y seguimiento que se requiere en un momento de cambio.",
  },
  {
    name: "Núria Martí",
    company: "Nanusens",
    avatar: "/avatars/nuria.jpeg",
    rating: 5,
    date: "4 de febrero, 2026",
    title: "Experiencia de selección excelente",
    text: "Borja es una persona excepcional, un ejemplo de cómo debería gestionarse un proceso de selección. Desde el primer momento supo entender mi perfil y encontrar un encaje perfecto con la empresa. Su profesionalidad es impecable, pero lo que realmente marca la diferencia es su cercanía y humanidad durante todo el proceso.",
  },
  {
    name: "Abhairaj Singh",
    company: "IBM",
    avatar: "/avatars/ABJ.jpeg",
    rating: 4,
    date: "2 de febrero, 2026",
    title: "Borja was great",
    text: "Borja gave me the confidence to do my best. Unfortunately, I could not secure the job but this was a good learning experience.",
  },
  {
    name: "Nicolas Sopeña Lopez De Lerma",
    company: "Astara",
    avatar: "/avatars/nicolas.png",
    rating: 5,
    date: "14 de enero, 2026",
    title: "Excellent service and management",
    text: "Excellent service and management.",
  },
  {
    name: "Laura Núñez Molero",
    company: "CECOP Group",
    avatar: "/avatars/LAURA .png",
    rating: 5,
    date: "13 de enero, 2026",
    title: "Todo muy bien 👍",
    text: "Todo muy bien 👍",
  },
]

// Reseña destacada en grande (índice dentro de `reviews`)
const FEATURED = 1

const STAR = "M10 1l2.39 5.26 5.61.49-4.2 3.76 1.3 5.49L10 13.27l-5.1 2.73 1.3-5.49L2 6.75l5.61-.49z"

function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <defs>
              <clipPath id={`tp-${size}-${i}-${Math.round(fill * 100)}`}>
                <rect x="0" y="0" width={20 * fill} height="20" />
              </clipPath>
            </defs>
            <path d={STAR} fill="#dcdce6" />
            <path d={STAR} fill="#00b67a" clipPath={`url(#tp-${size}-${i}-${Math.round(fill * 100)})`} />
          </svg>
        )
      })}
    </div>
  )
}

function Avatar({ name, avatar, size = 40 }: { name: string; avatar: string; size?: number }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  if (avatar) {
    return (
      <div className="relative rounded-full overflow-hidden flex-shrink-0" style={{ width: size, height: size }}>
        <Image src={avatar} alt={name} fill sizes={`${size}px`} className="object-cover" />
      </div>
    )
  }
  return (
    <div
      className="rounded-full bg-boticPurple/10 flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <span className="text-sm font-semibold text-boticPurple">{initials}</span>
    </div>
  )
}

function Author({ review, size = 40 }: { review: (typeof reviews)[number]; size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name={review.name} avatar={review.avatar} size={size} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">{review.name}</p>
        <p className="text-xs text-gray-500 truncate">
          {review.company && <span className="text-boticPurple font-medium">{review.company}</span>}
          {review.company && " · "}
          {review.date}
        </p>
      </div>
    </div>
  )
}

export default function TrustpilotReviews() {
  const { language } = useLanguage()
  const en = language === "en"

  const featured = reviews[FEATURED]
  const rest = reviews.filter((_, i) => i !== FEATURED)
  const ratingLabel = RATING.toLocaleString(en ? "en-GB" : "es-ES", { minimumFractionDigits: 1 })

  return (
    <section id="resenas" className="py-16 md:py-20 bg-white scroll-mt-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-2 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            {en ? "What our clients say" : "Lo que dicen de nosotros"}
          </h2>
          <p className="text-sm text-gray-500">{en ? "Verified reviews on Trustpilot" : "Reseñas verificadas en Trustpilot"}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Nota de Trustpilot */}
          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-3xl bg-[#1A1A2E] p-7 text-white transition hover:-translate-y-0.5 sm:col-span-2 lg:col-span-4 lg:p-9"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d={STAR} fill="#00b67a" /></svg>
              Trustpilot
            </div>
            <div className="mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold leading-none md:text-7xl">{ratingLabel}</span>
                <span className="text-lg text-white/60">/ 5</span>
              </div>
              <div className="mt-4"><Stars rating={RATING} size={26} /></div>
              <p className="mt-3 text-sm text-white/70">
                {en ? `${reviews.length} verified reviews` : `${reviews.length} reseñas verificadas`}
              </p>
            </div>
            <span className="mt-8 text-sm font-semibold text-[#00b67a] group-hover:underline">
              {en ? "See all reviews →" : "Ver todas las reseñas →"}
            </span>
          </a>

          {/* Reseña destacada */}
          <figure className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-gray-50 p-7 sm:col-span-2 lg:col-span-8 lg:p-10">
            <div>
              <Stars rating={featured.rating} size={22} />
              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-gray-900 md:text-2xl lg:text-[1.7rem] lg:leading-snug">
                “{featured.text}”
              </blockquote>
            </div>
            <figcaption className="mt-8">
              <Author review={featured} size={48} />
            </figcaption>
          </figure>

          {/* Resto de reseñas */}
          {rest.map((review, i) => (
            <figure
              key={i}
              className="flex flex-col gap-4 rounded-3xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-1 lg:col-span-3"
            >
              <Stars rating={review.rating} />
              <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-gray-700">“{review.text}”</blockquote>
              <figcaption className="border-t border-gray-100 pt-4">
                <Author review={review} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
