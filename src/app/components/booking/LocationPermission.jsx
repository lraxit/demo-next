'use client'

import { useEffect, useRef } from 'react'
import {
  MapPinIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'

export default function LocationPermission({
  onAllow,
  onDecline,
  pending
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="location-title"
      onCancel={(event) => {
        event.preventDefault()

        if (!pending) onDecline()
      }}
      className="m-auto w-[90%] max-w-md rounded-xl bg-white p-8
                 text-center text-slate-900 shadow-xl backdrop:bg-black/60"
    >
      <MapPinIcon className="mx-auto mb-5 size-12 text-blue-900" />

      <h2 id="location-title" className="text-2xl font-semibold">
        Why do we need your location?
      </h2>

      <p className="mt-4 text-gray-600">
        Your location helps us suggest nearby pickup addresses,
        making it quicker and easier to book your transportation.
      </p>

      <p className="mt-3 text-sm text-gray-500">
        Sharing your location is optional. You can always
        enter your pickup address manually.
      </p>

      <button
        type="button"
        onClick={onAllow}
        disabled={pending}
        className="mt-6 flex w-full items-center justify-center gap-2
                   rounded-md bg-blue-900 p-3 text-white
                   hover:bg-blue-950 disabled:opacity-60"
      >
        {pending && <ArrowPathIcon className="size-5 animate-spin" />}

        {pending ? 'Getting location...' : 'Allow location access'}
      </button>

      <button
        type="button"
        onClick={onDecline}
        disabled={pending}
        className="mt-2 w-full p-3 text-gray-500 hover:text-black"
      >
        Not now
      </button>

      <div className="mt-4 flex items-center justify-center gap-2
                      text-xs text-gray-500">
        <ShieldCheckIcon className="size-4" />
        Used to improve address suggestions
      </div>
    </dialog>
  )
}
