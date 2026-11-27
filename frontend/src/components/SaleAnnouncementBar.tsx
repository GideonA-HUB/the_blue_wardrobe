import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'

export type SaleAnnouncement = {
  id: number
  title: string
  badge_text?: string
  headline?: string
  offer_website?: string
  offer_whatsapp?: string
  offer_extra?: string
  marquee_text: string
  megaphone_image_url?: string | null
  poster_image_url?: string | null
  cta_label?: string
  cta_url?: string
  order?: number
  start_date?: string | null
  end_date?: string | null
}

type SaleAnnouncementBarProps = {
  announcements?: SaleAnnouncement[] | null
}

function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url)
}

function CtaLink({
  label,
  url,
  className,
}: {
  label: string
  url: string
  className: string
}) {
  if (isExternalUrl(url)) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    )
  }
  return (
    <Link to={url || '/designs'} className={className}>
      {label}
    </Link>
  )
}

function MarqueeTrack({ text }: { text: string }) {
  const segments = useMemo(() => {
    const clean = text.trim()
    if (!clean) return []
    // Duplicate enough copies for a seamless loop on wide screens
    return Array.from({ length: 4 }, () => clean)
  }, [text])

  if (segments.length === 0) return null

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-blue-wardrobe-dark">
      <div className="sale-marquee-track flex w-max items-center gap-10 whitespace-nowrap py-2.5 text-sm tracking-wide text-white/95 sm:py-3 sm:text-[15px]">
        {segments.map((chunk, index) => (
          <span key={`a-${index}`} className="inline-flex items-center gap-10">
            <span>{chunk}</span>
            <span aria-hidden className="text-blue-luxury-300">
              ◆
            </span>
          </span>
        ))}
        {segments.map((chunk, index) => (
          <span key={`b-${index}`} className="inline-flex items-center gap-10" aria-hidden>
            <span>{chunk}</span>
            <span className="text-blue-luxury-300">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function SaleAnnouncementBar({ announcements }: SaleAnnouncementBarProps) {
  const active = Array.isArray(announcements) ? announcements : []
  if (active.length === 0) return null

  const primary = active[0]
  const offers = [primary.offer_website, primary.offer_whatsapp, primary.offer_extra].filter(
    (value): value is string => Boolean(value && value.trim()),
  )
  const ctaLabel = (primary.cta_label || 'Shop the Sale').trim()
  const ctaUrl = (primary.cta_url || '/designs').trim()
  const marqueeSource =
    active
      .map((item) => item.marquee_text?.trim())
      .filter(Boolean)
      .join('   ·   ') || primary.marquee_text

  const formatDate = (value?: string | null) => {
    if (!value) return null
    const parsed = new Date(`${value}T12:00:00`)
    if (Number.isNaN(parsed.getTime())) return null
    return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  const startLabel = formatDate(primary.start_date)
  const endLabel = formatDate(primary.end_date)
  const scheduleLabel =
    startLabel && endLabel
      ? `${startLabel} – ${endLabel}`
      : startLabel
        ? `From ${startLabel}`
        : endLabel
          ? `Until ${endLabel}`
          : null

  return (
    <section
      aria-label="Sale announcement"
      className="relative mb-2 overflow-hidden bg-gradient-to-br from-blue-wardrobe-dark via-[#0b1c3d] to-slate-950 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.18),transparent_55%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 sm:py-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8">
        {primary.megaphone_image_url ? (
          <div className="hidden shrink-0 lg:block">
            <img
              src={primary.megaphone_image_url}
              alt=""
              className="h-20 w-20 object-contain drop-shadow-lg xl:h-24 xl:w-24"
            />
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {primary.badge_text ? (
              <span className="inline-flex rounded-full border border-blue-luxury-300/40 bg-blue-luxury-500/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-luxury-100">
                {primary.badge_text}
              </span>
            ) : null}
            {primary.headline ? (
              <p className="text-sm font-medium text-blue-50/90 sm:text-base">{primary.headline}</p>
            ) : null}
          </div>

          <h2 className="mt-2 font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl md:text-3xl">
            {primary.title}
          </h2>

          {scheduleLabel ? (
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-blue-100/70">{scheduleLabel}</p>
          ) : null}

          {offers.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {offers.map((offer) => (
                <span
                  key={offer}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white/90"
                >
                  {offer}
                </span>
              ))}
            </div>
          ) : null}

          {ctaLabel ? (
            <div className="mt-4">
              <CtaLink
                label={ctaLabel}
                url={ctaUrl}
                className="inline-flex items-center rounded-full border border-white/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-wardrobe-dark transition hover:bg-blue-luxury-100"
              />
            </div>
          ) : null}
        </div>

        {primary.poster_image_url ? (
          <div className="mx-auto w-full max-w-[11rem] shrink-0 sm:max-w-[13rem] lg:mx-0">
            <img
              src={primary.poster_image_url}
              alt={primary.title}
              className="aspect-[3/4] w-full rounded-lg object-cover object-top shadow-xl ring-1 ring-white/10"
            />
          </div>
        ) : null}
      </div>

      <MarqueeTrack text={marqueeSource} />

      <style>{`
        @keyframes sale-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .sale-marquee-track {
          animation: sale-marquee-scroll 42s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .sale-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
