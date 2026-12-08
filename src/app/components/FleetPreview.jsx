import { cars } from '@/app/data/vehicles.js'
import VehicleCard from './VehicleCard'
import Link from 'next/link'
import { ArrowRightIcon, UsersIcon } from '@heroicons/react/24/outline'
import Divider from './Divider'

const featuredVehicles = ['chrysler-limousine', 'hummer-limousine', 'escalade-limousine']

export default function FleetPreview() {
  return (
    <section className="bg-[#F8F7F4] px-[5vw] py-16 lg:py-24">
      <div className="mb-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#092477]">The Elite Fleet</p>

        <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-[-0.04em] text-[#07132D]">
          Arrive in
          <span className="block italic text-[#092477]"> style.</span>
        </h2>

        <p className="mt-5 max-w-xl font-serif text-lg italic text-slate-600">
          Discover the perfect vehicle for your next occasion.
        </p>

        <Divider />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredVehicles.map((slug) => (
          <VehicleCard key={slug} slug={slug} car={cars[slug]} />
        ))}

        {/* Browse All */}
      </div>
      <Link href="/fleet" className="group my-10 flex w-full items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#092477]">Browse All Vehicles</span>

        <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#092477] text-white transition-colors duration-100 group-hover:bg-[#07132D]">
          <ArrowRightIcon className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
        </span>
      </Link>
    </section>
  )
}
