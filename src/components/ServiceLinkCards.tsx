import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { serviceName, serviceNav } from '../data/ministries'

/** The services, each led by its own photo, so the shape of the work is
 *  visible outside the nav menu too.
 *
 *  On phones they are square photo tiles, two to a row, with the name set on
 *  the photo; the whole tile opens the service. From `md` they open up into
 *  photo-led cards, three to a row on wide screens, where only "تعرّف على
 *  الخدمة" is clickable and a short last row sits centred. */
export function ServiceLinkCards() {
  const odd = serviceNav.length % 2 === 1
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:flex lg:flex-wrap lg:justify-center">
      {serviceNav.map((service, i) => {
        const name = serviceName(service.label)
        const photo = service.photo?.src ?? '/placeholder-photo.svg'
        return (
          <li
            key={service.path}
            className={`lg:w-[calc((100%-2.5rem)/3)] ${
              // A lone last tile centres under the pair above it.
              odd && i === serviceNav.length - 1
                ? 'col-span-2 w-[calc((100%-0.75rem)/2)] justify-self-center sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-1.25rem)/2)]'
                : ''
            }`}
          >
            {/* Phones: one tile, one tap target. */}
            <Link
              to={service.path}
              className="group relative block aspect-square overflow-hidden rounded-2xl border border-secondary-line bg-secondary-soft shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 md:hidden"
            >
              <img
                src={photo}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-active:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="mb-2 block h-1 w-7 rounded-full bg-secondary" />
                <span className="block text-balance text-[0.95rem] font-black leading-snug text-white">
                  {name}
                </span>
              </div>
            </Link>

            {/* md and up: the photo-led card. */}
            <div className="group hidden h-full flex-col overflow-hidden rounded-2xl border border-secondary-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1 focus-within:shadow-lift md:flex">
              {/* Photo. Decorative: the heading on it names the service. */}
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary-soft">
                <img
                  src={photo}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/35 to-brand/5"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  {/* The rule stretches on hover — the card's one moving part. */}
                  <span className="mb-3 block h-1 w-10 rounded-full bg-secondary transition-all duration-300 group-hover:w-16" />
                  <h3 className="text-xl font-black text-white">{name}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                {service.blurb && <p className="leading-loose text-body">{service.blurb}</p>}

                {/* The card's only link. Every card would otherwise announce
                    the same "تعرّف على الخدمة", so the accessible name carries
                    the service it belongs to. */}
                <Link
                  to={service.path}
                  aria-label={`تعرّف على ${name}`}
                  className="mt-auto inline-flex items-center gap-1.5 self-start rounded pt-5 text-sm font-bold text-secondary-dark transition-all duration-300 hover:gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2"
                >
                  تعرّف على الخدمة
                  <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
