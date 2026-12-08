import { MapPinIcon, CalendarDaysIcon, UsersIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

import ArrowLink from './ArrowLink'

import PickupLocation from './booking/PickupLocation'

export default function QuickBooking() {
  return (
    <form
      action="/book"
      method="GET"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50
                 w-11/12 grid grid-cols-4 gap-3
                 bg-white p-5 rounded-xl shadow-xl scale-85"
    >
      <div className="flex items-center gap-3 border p-4">
        <MapPinIcon className="size-6 text-blue-900" />
        <PickupLocation />
      </div>

      <div className="flex items-center gap-3 border p-4">
        <CalendarDaysIcon className="size-6 text-blue-900" />

        <input type="date" name="date" aria-label="Pickup date" required className="w-full outline-none" />
      </div>

      <div className="flex items-center gap-3 border p-4">
        <UsersIcon className="size-6 text-blue-900" />

        <input
          type="number"
          name="passengers"
          placeholder="Passengers"
          aria-label="Passengers"
          min={1}
          max={50}
          required
          className="w-full outline-none"
        />
      </div>

      <ArrowLink href="book">
        Request
      </ArrowLink>
    </form>
  )
}
