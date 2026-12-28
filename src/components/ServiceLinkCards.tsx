import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { serviceName, serviceNav } from '../data/ministries'

/** The services as cards, each led by its own photo, so the shape of the work
 *  is visible outside the nav menu too. Only "تعرّف على الخدمة" is clickable —
 *  the card and its title are not links, so there is one obvious target rather
 *  than a whole panel that happens to navigate.
 *
 *  On phones each card is a row — a photo thumbnail beside the name — so the
 *  five services fit in about two screens instead of five. From `md` they open
 *  up into photo-led cards with the name set on the photo, three to a row on
 *  wide screens, where a short last row sits centred rather than leaving a
 *  hole at its end. */
export function ServiceLinkCards() {
  return (
    <ul className="grid gap-3 sm:gap-4 md:grid-cols-2 md:gap-5 lg:flex lg:flex-wrap lg:justify-center">
      {serviceNav.map((service) => {
        const name = serviceName(service.label)
        return (
          <li
            key={service.path}
            className="group flex overflow-hidden rounded-2xl lg:w-[calc((100%-2.5rem)/3)] border border-secondary-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1 focus-within:shadow-lift md:flex-col"
          >
            {/* Photo. Decorative: the heading names the service. A square
                thumbnail on phones, a wide panel from md. */}
            <div className="relative w-28 shrink-0 self-stretch overflow-hidden bg-secondary-soft sm:w-36 md:aspect-[16/10] md:w-auto md:self-auto">
              <img
                src={service.photo?.src ?? '/placeholder-photo.svg'}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-t from-brand/90 via-brand/35 to-brand/5 md:block"
              />

              <div className="absolute inset-x-0 bottom-0 hidden p-5 md:block">
                {/* The rule stretches on hover — the card's one moving part. */}
                <span className="mb-3 block h-1 w-10 rounded-full bg-secondary transition-all duration-300 group-hover:w-16" />
                <h3 className="text-xl font-black text-white">{name}</h3>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 md:p-6">
              {/* On phones the name sits here, beside the thumbnail. */}
              <h3 className="text-lg font-black leading-snug text-ink md:hidden">{name}</h3>
              <span className="mt-2 block h-1 w-8 rounded-full bg-secondary transition-all duration-300 group-hover:w-12 md:hidden" />

              {service.blurb && (
                <p className="mt-2 text-sm leading-relaxed text-body md:mt-0 md:text-base md:leading-loose">
                  {service.blurb}
                </p>
              )}

              {/* The card's only link. Every card would otherwise announce the
                  same "تعرّف على الخدمة", so the accessible name carries the
                  service it belongs to. */}
              <Link
                to={service.path}
                aria-label={`تعرّف على ${name}`}
                className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start rounded pt-3 text-sm font-bold text-secondary-dark transition-all duration-300 hover:gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 md:pt-5"
              >
                تعرّف على الخدمة
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
