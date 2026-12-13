"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useLanguage } from "@/lib/i18n/LanguageContext"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import { useRef } from "react"

const TRUSTPILOT_URL = "https://es.trustpilot.com/review/boticpartners.com"
const RATING = 4.5
const TOTAL_REVIEWS = 13

const reviews = [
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
    name: "Ana",
    company: "",
    avatar: "",
    rating: 5,
    date: "23 de septiembre, 2026",
    title: "Muy contenta con la atención",
    text: "Muy contenta con la atención de Borja, gracias a él conseguí una entrevista en una buena empresa ya que me contactó para reclutarme. Además te facilita mucha información y consejos de cara a la entrevista y hace seguimiento de cómo va el proceso de contratación.",
  },
  {
    name: "Aristidis Gianicopulos",
    company: "",
    avatar: "",
    rating: 5,
    date: "22 de septiembre, 2026",
    title: "Servicio profesional",
    text: "Borja me ha ayudado para acercarme a una oportunidad laboral y la verdad que el servicio por su parte fue excelente, respondía rápido y te acompaña durante todo el proceso!",
  },
  {
    name: "Federico Barrientos",
    company: "",
    avatar: "",
    rating: 5,
    date: "17 de septiembre, 2026",
    title: "Super recomendable",
    text: "Borja me acercó una excelente oportunidad laboral, me fue acompañando a lo largo de todo el proceso y es muy atento para ayudarte en lo que necesites.",
  },
  {
    name: "Victor Lobo",
    company: "",
    avatar: "",
    rating: 5,
    date: "3 de septiembre, 2026",
    title: "Headhunting confiable",
    text: "Son serios, profesionales y aseguran la calidad de los perfiles con muchas garantías en el proceso de selección.",
  },
  {
    name: "Franco Ferrari",
    company: "",
    avatar: "",
    rating: 5,
    date: "27 de julio, 2026",
    title: "Todo perfecto",
    text: "Borja es muy profesional, ayudó mucho a que el proceso de selección sea simple, fácil y rápido. En todo momento hizo seguimiento y respondió mis preguntas.",
  },
  {
    name: "Karem Quiroz",
    company: "",
    avatar: "",
    rating: 5,
    date: "2 de julio, 2026",
    title: "Profesional",
    text: "Profesional, el proceso fue muy ordenado y mucha comunicación.",
  },
  {
    name: "Vicent Rodrigo",
    company: "",
    avatar: "",
    rating: 5,
    date: "22 de junio, 2026",
    title: "Servicio excelente",
    text: "Quiero agradecer a Borja por su profesionalidad y cercanía durante todo el proceso. Desde el primer contacto me explicó la oportunidad de forma clara y estuvo disponible para resolver cualquier duda.",
  },
  {
    name: "Vanessa Moya",
    company: "",
    avatar: "",
    rating: 5,
    date: "13 de abril, 2026",
    title: "Muy complacida",
    text: "Desde que me contactaron, ha sido un proceso sencillo. Lograron involucrarme en la selección de una empresa que tiene mis valores y me siento muy complacida desde el primer contacto.",
  },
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
const FEATURED = 0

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

  const plugin = useRef(Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }))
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
                {en ? `${TOTAL_REVIEWS} verified reviews` : `${TOTAL_REVIEWS} reseñas verificadas`}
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

        </div>

        {/* Resto de reseñas en carrusel */}
        <Carousel opts={{ align: "start", loop: true }} plugins={[plugin.current]} className="mt-5">
          <CarouselContent className="-ml-4 lg:-ml-5">
            {rest.map((review, i) => (
              <CarouselItem key={i} className="pl-4 sm:basis-1/2 lg:basis-1/3 lg:pl-5 xl:basis-1/4">
                <figure className="flex h-full flex-col gap-4 rounded-3xl border border-gray-200 bg-white p-6">
                  <Stars rating={review.rating} />
                  <p className="font-semibold text-gray-900">{review.title}</p>
                  <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-gray-700">“{review.text}”</blockquote>
                  <figcaption className="border-t border-gray-100 pt-4">
                    <Author review={review} />
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex justify-center gap-3">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
