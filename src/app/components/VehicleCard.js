import Link from 'next/link'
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
    <article className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#B8C2D0]/70 bg-[#F8F7F4] transition-colors duration-300 hover:border-[#092477]">

      {/* Vehicle Showcase */}
      <div className="relative overflow-hidden bg-linear-to-b from-[#E8ECF1] to-[#F8F7F4]">

        {/* Top Information */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-5">

          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#092477]">
            The Elite Fleet
          </span>

          <div className="flex items-center gap-2 text-xs font-medium text-[#07132D]">
            <UsersIcon className="size-5 shrink-0 text-[#092477]" />
            <span>{car.passengers} Guests</span>
          </div>

        </div>

        {/* Vehicle Image */}
        <div className="flex h-44 items-center justify-center px-5 py-4 sm:h-56">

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

      {/* Vehicle Information */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-2">

        {/* Decorative Accent */}
        <div className="mb-4 h-0.5 w-12 bg-linear-to-r from-[#092477] to-[#B8C2D0]" />

        <h2 className="font-serif text-2xl leading-tight tracking-[-0.025em] text-[#07132D] sm:text-3xl">
          {car.model}
        </h2>

        <p className="mt-3 mb-6 font-serif text-base italic leading-relaxed text-slate-600">
          {car.description}
        </p>

        {/* Vehicle Details Link */}
        <div className="mt-auto border-t border-[#B8C2D0]/70 pt-4">

          <Link
            href={`/fleet/${slug}`}
            className="flex items-center justify-between gap-4 after:absolute after:inset-0"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#092477]">
              Book Vehicle
            </span>

            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#092477] text-white transition-colors duration-300 group-hover:bg-[#07132D]">

              <ArrowRightIcon className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />

            </span>
          </Link>

        </div>

      </div>

    </article>
  )
}
