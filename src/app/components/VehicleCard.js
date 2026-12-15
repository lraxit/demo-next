import Link from 'next/link'
import Divider from './Divider'
import {
  ArrowRightIcon,
  UsersIcon
} from '@heroicons/react/24/outline'

export default function VehicleCard({
  slug,
  car,
  priority = false
}) {
  return (
    <article className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-300 bg-stone-50 transition-colors duration-300 hover:border-primary">
      {/* Vehicle Showcase */}
      <div className="relative overflow-hidden bg-linear-to-b from-slate-200 to-stone-50">
        {/* Top Information */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">The Elite Fleet</span>

          <div className="flex items-center gap-2 text-xs font-medium text-primary-dark">
            <UsersIcon className="size-5 shrink-0 text-primary" />
            <span>{car.passengers} Guests</span>
          </div>
        </div>

        {/* Vehicle Image */}
        <div className="flex items-center justify-center px-5 py-4 sm:h-56 lg:h-44">
          <img
            src={car.thumbnailImage}
            alt={car.model}
            draggable={false}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
        </div>
      </div>

      <Divider w="10%" h="2px" className="mx-6 my-3" />

      <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
        <h2 className="font-serif text-2xl leading-tight tracking-tight text-primary-dark sm:text-3xl">{car.model}</h2>

        <p className="mb-6 mt-3 font-serif text-base italic leading-relaxed text-slate-600">{car.description}</p>

        {/* Vehicle Details Link */}
        <div className="mt-auto border-t border-slate-300 pt-4">
          <Link
            href={`/fleet/${slug}`}
            className="flex items-center justify-between gap-4 after:absolute after:inset-0"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Book Vehicle</span>

            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-primary text-white transition-colors duration-300 group-hover:bg-primary-dark">
              <ArrowRightIcon className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}
