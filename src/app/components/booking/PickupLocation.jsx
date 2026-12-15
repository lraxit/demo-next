'use client'

import { useState, useId, useRef } from 'react'
import { MapPinIcon, ArrowPathIcon, XMarkIcon, BuildingOffice2Icon } from '@heroicons/react/24/outline'
import useAddressSearch from '@/app/hooks/useAddressSearch'
import useDropdownPosition from '@/app/hooks/useDropdownPosition'

export default function PickupLocation({
  name = 'pickup', placeholder = 'Pickup location', required = true,
  value: controlledValue = undefined,
  defaultValue = '',
  onValueChange = undefined,
  onBlur = undefined,
  inputRef: formRef = undefined,
  id = undefined,
  invalid = false,
  describedBy = undefined,
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = controlledValue ?? internalValue
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [selected, setSelected] = useState(null)
  const listId = useId()
  const inputRef = useRef(null)
  const selectedAddress = selected?.displayValue === value ? selected : null
  const showDropdown = open && !selectedAddress && value.trim().length >= 3
  const { suggestions, loading, error } = useAddressSearch(value, null, showDropdown)
  const { containerRef, dropdownRef, upward, maxHeight } = useDropdownPosition(showDropdown, suggestions)

  function updateValue(text) {
    if (controlledValue === undefined) setInternalValue(text)
    onValueChange?.(text)
  }

  function selectAddress(address) {
    const formatted = address.formatted || address.address_line1 || ''
    const displayValue = address.name && !formatted.toLowerCase().includes(address.name.toLowerCase())
      ? `${address.name}, ${formatted}` : formatted
    updateValue(displayValue)
    setSelected({ ...address, displayValue })
    setOpen(false)
    setActiveIndex(-1)
  }

  function clearAddress() {
    updateValue('')
    setSelected(null)
    setActiveIndex(-1)
    inputRef.current?.focus()
    setOpen(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
      return
    }
    if (!showDropdown || loading || !suggestions.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = event.key === 'ArrowDown'
        ? Math.min(activeIndex + 1, suggestions.length - 1)
        : Math.max(activeIndex - 1, 0)
      setActiveIndex(next)
      document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: 'nearest' })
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
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false)
          setActiveIndex(-1)
          onBlur?.()
        }
      }}
    >
      <div className="flex items-center gap-3">
        <input
          ref={node => {
            inputRef.current = node
            if (typeof formRef === 'function') formRef(node)
            else if (formRef) formRef.current = node
          }}
          id={id}
          type="text"
          name={name}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          required={required}
          aria-required={required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          role="combobox"
          aria-label={id ? undefined : placeholder}
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={showDropdown && !loading && suggestions[activeIndex] ? `${listId}-${activeIndex}` : undefined}
          className="w-full min-w-0 bg-transparent outline-none"
          onFocus={() => setOpen(true)}
          onChange={event => {
            updateValue(event.target.value)
            setSelected(null)
            setActiveIndex(-1)
            setOpen(true)
          }}
          onKeyDown={handleKeyDown}
        />
        {loading && showDropdown ? (
          <ArrowPathIcon className="size-5 shrink-0 animate-spin text-blue-900" role="status" aria-label="Searching locations" />
        ) : value ? (
          <button type="button" aria-label="Clear location" onClick={clearAddress} className="shrink-0">
            <XMarkIcon className="size-5 text-gray-400 hover:text-black" />
          </button>
        ) : null}
      </div>

      <input type="hidden" name={`${name}Latitude`} value={selectedAddress?.lat ?? ''} />
      <input type="hidden" name={`${name}Longitude`} value={selectedAddress?.lon ?? ''} />
      <input type="hidden" name={`${name}PlaceId`} value={selectedAddress?.place_id ?? ''} />

      {showDropdown && (
        <div
          ref={dropdownRef}
          style={{ maxHeight }}
          className={`absolute left-0 z-50 w-full min-w-[min(280px,75vw)] overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-xl ${upward ? 'bottom-full mb-3' : 'top-full mt-3'}`}
        >
          <div id={listId} role="listbox" aria-label="Location suggestions" aria-busy={loading}>
            {!loading && suggestions.map((address, index) => {
              const Icon = address.result_type === 'amenity' ? BuildingOffice2Icon : MapPinIcon
              const title = address.name || address.address_line1 || address.formatted
              const subtitle = address.name && address.address_line1 !== address.name
                ? [address.address_line1, address.address_line2].filter(Boolean).join(', ')
                : address.address_line2
              return (
                <div
                  key={address.place_id || `${address.formatted}-${index}`}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseDown={event => event.preventDefault()}
                  onClick={() => selectAddress(address)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center gap-3 border-b border-gray-100 p-3 ${activeIndex === index ? 'bg-blue-50' : ''}`}
                >
                  <Icon className="size-5 shrink-0 text-blue-900" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">{title}</p>
                    <p className="text-xs text-gray-500">{subtitle}</p>
                  </div>
                </div>
              )
            })}
          </div>
          {loading && <p className="p-3 text-sm text-gray-500" role="status">Searching locations...</p>}
          {!loading && !suggestions.length && (
            <p className="p-3 text-sm text-gray-500" role="status">
              {error ? 'Search unavailable. Enter your location manually.' : 'No matches. You can enter your location manually.'}
            </p>
          )}
          <div className="p-2 text-right text-xs text-gray-500">
            Powered by{' '}
            <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">Geoapify</a>
            {' · '}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="hover:underline">© OpenStreetMap</a>
          </div>
        </div>
      )}
    </div>
  )
}
