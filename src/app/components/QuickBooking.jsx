'use client'

import { usePathname } from 'next/navigation'
import {
  MapPinIcon,
  CalendarDaysIcon,
  UsersIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'

import PickupLocation from './booking/PickupLocation'

export default function QuickBooking() {
  const pathname = usePathname()

  if (pathname === '/book') {
    return null
  }

  return (
    <form
      action="/book"
      method="GET"
      className="fixed bottom-4 left-1/2 z-50 grid w-4/5
                 max-w-7xl -translate-x-1/2 grid-cols-4 gap-3
                 rounded-xl bg-white p-4 shadow-xl"
    >
      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <MapPinIcon className="size-6 shrink-0 text-primary" />

        <PickupLocation name="pickup" placeholder="Pickup location" required={false} />
      </div>

      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <CalendarDaysIcon className="size-6 shrink-0 text-primary" />

        <input type="date" name="date" aria-label="Pickup date" className="w-full outline-none" />
      </div>

      <div className="flex items-center gap-3 border border-slate-500 p-4">
        <UsersIcon className="size-6 shrink-0 text-primary" />

        <input
          type="number"
          name="passengers"
          placeholder="Passengers"
          aria-label="Passengers"
          min={1}
          max={50}
          step={1}
          className="w-full outline-none"
        />
      </div>

      <button
        type="submit"
        className="flex cursor-pointer items-center justify-between
                   gap-6 bg-primary px-5 text-sm uppercase
                   tracking-widest text-white transition-colors
                   hover:bg-primary-dark"
      >
        Request
        <ArrowRightIcon className="size-5 shrink-0" />
      </button>
    </form>
  )
}
