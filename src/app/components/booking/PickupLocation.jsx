'use client'

import { useState, useId, useRef } from 'react'

import {
  MapPinIcon,
  ArrowPathIcon,
  XMarkIcon,
  BuildingOffice2Icon
} from '@heroicons/react/24/outline'

import useAddressSearch from '@/app/hooks/useAddressSearch'
import useLocation from '@/app/hooks/useLocation'
import useDropdownPosition from '@/app/hooks/useDropdownPosition'

import LocationPermission from './LocationPermission'

export default function PickupLocation({
  name = 'pickup',
  placeholder = 'Pickup location'
}) {
  const [value, setValue] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [selected, setSelected] = useState(null)

  const listId = useId()
  const inputRef = useRef(null)

  const {
    location,
    showPermission,
    pending,
    checkPermission,
    allowLocation,
    declineLocation
  } = useLocation()

  const showDropdown =
    open &&
    !showPermission &&
    !selected &&
    value.trim().length >= 3

  const {
    suggestions,
    loading,
    error
  } = useAddressSearch(value, location, showDropdown)

  const {
    containerRef,
    dropdownRef,
    upward,
    maxHeight
  } = useDropdownPosition(showDropdown, suggestions)

  function selectAddress(address) {
    const formatted = address.formatted

    const displayValue =
      address.name &&
      !formatted.toLowerCase().includes(address.name.toLowerCase())
        ? `${address.name}, ${formatted}`
        : formatted

    setValue(displayValue)
    setSelected(address)
    setOpen(false)
    setActiveIndex(-1)
  }

  function clearAddress() {
    setValue('')
    setSelected(null)
    setActiveIndex(-1)
    setOpen(false)

    inputRef.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
      return
    }

    if (!showDropdown || !suggestions.length) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()

      setActiveIndex(index =>
        Math.min(index + 1, suggestions.length - 1)
      )
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      setActiveIndex(index => Math.max(index - 1, 0))
    }

    if (event.key === 'Enter' && suggestions[activeIndex]) {
      event.preventDefault()
      selectAddress(suggestions[activeIndex])
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full min-w-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false)
          setActiveIndex(-1)
        }
      }}
    >
      {/* Location input */}
      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          type="text"
          name={name}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          required
          role="combobox"
          aria-label={placeholder}
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={
            showDropdown && suggestions[activeIndex]
              ? `${listId}-${activeIndex}`
              : undefined
          }
          className="w-full min-w-0 bg-transparent outline-none"
          onFocus={() => {
            setOpen(true)
            checkPermission()
          }}
          onChange={(event) => {
            setValue(event.target.value)
            setSelected(null)
            setActiveIndex(-1)
            setOpen(true)
          }}
          onKeyDown={handleKeyDown}
        />

        {/* Loading indicator / clear button */}
        {loading && showDropdown ? (
          <ArrowPathIcon
            className="size-5 shrink-0 animate-spin text-blue-900"
            role="status"
            aria-label="Searching locations"
          />
        ) : value ? (
          <button
            type="button"
            aria-label="Clear location"
            onClick={clearAddress}
            className="shrink-0"
          >
            <XMarkIcon className="size-5 text-gray-400 hover:text-black" />
          </button>
        ) : null}
      </div>

      {/* Selected location information */}
      <input
        type="hidden"
        name={`${name}Latitude`}
        value={selected?.lat ?? ''}
      />

      <input
        type="hidden"
        name={`${name}Longitude`}
        value={selected?.lon ?? ''}
      />

      <input
        type="hidden"
        name={`${name}PlaceId`}
        value={selected?.place_id ?? ''}
      />

      {/* Location suggestions */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          style={{ maxHeight }}
          className={`absolute left-0 z-50 w-full
                      min-w-[min(280px,75vw)]
                      overflow-y-auto rounded-lg
                      border border-gray-200 bg-white shadow-xl
                      ${upward ? 'bottom-full mb-3' : 'top-full mt-3'}`}
        >
          <div
            id={listId}
            role="listbox"
            aria-label="Location suggestions"
          >
            {suggestions.map((address, index) => {
              const isBusiness = address.result_type === 'amenity'

              const Icon = isBusiness
                ? BuildingOffice2Icon
                : MapPinIcon

              const title =
                address.name ||
                address.address_line1 ||
                address.formatted

              const subtitle =
                address.name &&
                address.address_line1 !== address.name
                  ? [address.address_line1, address.address_line2]
                      .filter(Boolean)
                      .join(', ')
                  : address.address_line2

              return (
                <div
                  key={address.place_id || index}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectAddress(address)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center gap-3
                              border-b border-gray-100 p-3
                              ${activeIndex === index ? 'bg-blue-50' : ''}`}
                >
                  <Icon className="size-5 shrink-0 text-blue-900" />

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">
                      {title}
                    </p>

                    <p className="text-xs text-gray-500">
                      {subtitle}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Search status */}
          {loading && (
            <p className="p-3 text-sm text-gray-500" role="status">
              Searching locations...
            </p>
          )}

          {!loading && !suggestions.length && (
            <p className="p-3 text-sm text-gray-500" role="status">
              {error
                ? 'Search unavailable. Enter your location manually.'
                : 'No matches. You can enter your location manually.'}
            </p>
          )}

          {/* Attribution */}
          <div className="p-2 text-right text-xs text-gray-500">
            Powered by{' '}
            <a
              href="https://www.geoapify.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Geoapify
            </a>

            {' · '}

            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              © OpenStreetMap
            </a>
          </div>
        </div>
      )}

      {/* Location permission modal */}
      {showPermission && (
        <LocationPermission
          onAllow={allowLocation}
          onDecline={declineLocation}
          pending={pending}
        />
      )}
    </div>
  )
}
