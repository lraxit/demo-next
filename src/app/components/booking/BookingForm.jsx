'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import PickupLocationInput from '@/app/components/booking/PickupLocation'
import { defineStepper } from '@stepperize/react'
import {
  FormProvider,
  useController,
  useFieldArray,
  useForm,
  useFormContext,
  useWatch,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Section } from '@/app/components/Section'
import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'

/**
 * Booking Form
 * Next.js · Tailwind CSS 4 · Stepperize 9 · React Hook Form 7 · Zod 4
 *
 * Render <BookingForm /> to send quote requests, or pass an async onSubmit
 * from a client component. Throw on failure so the customer can retry.
 * QuickBooking sends pickup, date and passengers to /book with method="GET".
 * Link directly with /book?vehicle=hummer-limousine&package=christmas-lights-tour.
 */

// ── SETTINGS ────────────────────────────────────────────────────────────────

const settings = {
  colors: {
    primary: '#092477',
    hover: '#07132D',
    onPrimary: '#FFFFFF',
    text: '#07132D',
    muted: '#475569',
    background: '#FFFFFF',
    selected: '#EFF4FF',
    border: '#CBD5E1',
    error: '#B91C1C',
  },

  steps: {
    vehicle: 'Vehicle & Package',
    details: 'Trip Details',
    contact: 'Contact',
    review: 'Review',
  },

  buttons: {
    back: 'Back',
    next: 'Continue',
    edit: 'Edit',
    addStop: 'Add stop',
    submit: 'Request a Quote',
    sending: 'Sending…',
    preview: 'Preview Booking',
  },

  trip: {
    timeZone: 'America/Los_Angeles',
    timeZoneLabel: 'PT',
    maxNotes: 1500,
    addressPlaceholder: 'Street address and city, or airport',
    showVehicleImages: true,
    showPackages: true,
  },

  messages: {
    review: 'Reservations are subject to confirmation of availability and pricing.',
    successTitle: 'Quote request received',
    success: 'Thank you. We’ll contact you to confirm availability and pricing.',
    failure: 'We couldn’t send your request. Please try again.',
    noVehicles: 'There are no vehicles available right now.',
  },
}

// ── PACKAGE QUESTIONS ───────────────────────────────────────────────────────
// Match each group to its slug in data/packages.js. Copy a row to add a field.
// Each id becomes a key in booking.answers. Use a unique, simple name per group.
// Optional settings include required: true, placeholder: '...', type: 'time'.
// An empty array hides questions for that package. Unknown slugs use "default".

/** @typedef {{ id: string, label: string, type?: 'text' | 'time' | 'date' | 'textarea', placeholder?: string, required?: boolean }} Question */
/** @type {Record<string, Question[]>} */
const questions = {
  airport: [
    { id: 'airline', label: 'Airline', placeholder: 'United Airlines' },
    { id: 'flightNumber', label: 'Flight number', placeholder: 'UA 1234' },
    { id: 'flightTime', label: 'Scheduled arrival or departure', type: 'time' },
  ],
  wedding: [
    { id: 'ceremony', label: 'Ceremony location' },
    { id: 'reception', label: 'Reception location' },
  ],
  prom: [
    { id: 'school', label: 'School' },
    { id: 'venue', label: 'Event venue' },
  ],
  corporate: [{ id: 'company', label: 'Company name' }],
  'wine-tours': [{ id: 'wineries', label: 'Wineries you plan to visit', type: 'textarea' }],
  birthday: [{ id: 'plans', label: 'Birthday plans', type: 'textarea' }],
  'christmas-lights-tour': [
    { id: 'areas', label: 'Preferred neighborhoods' },
    { id: 'duration', label: 'Requested tour length', placeholder: 'e.g. 2 hours' },
  ],
  default: [{ id: 'details', label: 'Package details', type: 'textarea' }],
}

// ── FORM SETUP ──────────────────────────────────────────────────────────────

const { colors, steps: titles, buttons, trip, messages } = settings
const theme = {
  color: colors.text,
  ...Object.fromEntries(Object.entries(colors).map(([key, color]) => [`--booking-${key}`, color])),
}

const { useStepper, steps } = defineStepper([
  { id: 'vehicle', title: titles.vehicle, Component: Vehicle, fields: ['vehicle', 'package'] },
  {
    id: 'details',
    title: titles.details,
    Component: TripDetails,
    fields: ['date', 'time', 'passengers', 'pickup', 'stops', 'dropoff', 'answers', 'notes'],
  },
  {
    id: 'contact',
    title: titles.contact,
    Component: Contact,
    fields: ['firstName', 'lastName', 'email', 'phone'],
  },
  { id: 'review', title: titles.review, Component: Review, fields: [] },
])

/** @type {Record<string, { model: string, inService?: boolean, passengers?: string | number, thumbnailImage?: import('next/image').ImageProps['src'] }>} */
const fleet = cars
/** @type {Record<string, { title: string }>} */
const packageList = packages
const vehicles = Object.entries(fleet).filter(([, car]) => car.inService !== false)

/** @param {string} slug */
function packageQuestions(slug) {
  if (!trip.showPackages || !slug) return []
  return questions[slug] ?? questions.default
}

/** @typedef {z.infer<typeof bookingSchema>} Values */
/** @typedef {import('react-hook-form').FieldPath<Values>} FieldName */
/** @typedef {ReturnType<typeof useStepper>} Stepper */
/** @type {Values} */
const defaultValues = {
  vehicle: '',
  package: '',
  pickup: '',
  dropoff: '',
  stops: [],
  date: '',
  time: '',
  passengers: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
  answers: {},
}

const grid = 'grid gap-5 sm:grid-cols-2'
const button =
  'cursor-pointer rounded-sm px-6 py-3 font-medium transition-colors disabled:cursor-default disabled:opacity-50'
const input =
  'mt-2 w-full min-w-0 rounded-sm border border-(--booking-border) bg-(--booking-background) px-3 py-3 text-base text-(--booking-text) outline-offset-2 focus:outline-(--booking-primary) aria-invalid:border-(--booking-error)'

/** @param {string} slug */
function capacity(slug) {
  const range = String(fleet[slug]?.passengers ?? '')
  return Number(range.match(/\d+/g)?.at(-1)) || undefined
}

function localNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: trip.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const { year, month, day, hour, minute } = Object.fromEntries(parts.map(p => [p.type, p.value]))
  return `${year}-${month}-${day}T${hour}:${minute}`
}

// ── VALIDATION ──────────────────────────────────────────────────────────────

const address = z.string().trim().min(1, 'Enter an address or airport.').max(250)
const place = z.object({ latitude: z.string(), longitude: z.string(), placeId: z.string() }).optional()
const bookingSchema = z
  .object({
    vehicle: z.string().refine(value => vehicles.some(([slug]) => slug === value), 'Choose a vehicle.'),
    package: z
      .string()
      .refine(
        value => !value || (trip.showPackages && Object.hasOwn(packageList, value)),
        'Choose a valid package.',
      ),
    date: z.iso.date('Choose a pickup date.'),
    time: z.iso.time({ precision: -1, error: 'Choose a pickup time.' }),
    passengers: z
      .string()
      .refine(
        value => Number.isSafeInteger(Number(value)) && Number(value) > 0,
        'Enter a whole number of passengers above zero.',
      ),
    pickup: address,
    pickupPlace: place,
    stops: z.array(z.object({ address, place })),
    dropoff: address,
    dropoffPlace: place,
    firstName: z.string().trim().min(1, 'Enter your first name.').max(60),
    lastName: z.string().trim().min(1, 'Enter your last name.').max(60),
    email: z.string().trim().email('Enter a valid email address.'),
    phone: z
      .string()
      .trim()
      .refine(
        value => /^\+?[\d ().-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, '')),
        'Enter a phone number with 10–15 digits.',
      ),
    answers: z.record(z.string(), z.string().trim()),
    notes: z.string().trim().max(trip.maxNotes),
  })
  .superRefine((data, ctx) => {
    /** @param {keyof Values} name @param {string} message */
    function error(name, message) {
      ctx.addIssue({ code: 'custom', path: [name], message })
    }

    const max = capacity(data.vehicle)
    const pickup = `${data.date}T${data.time}`
    const now = localNow()

    if (max && Number(data.passengers) > max)
      error('passengers', `This vehicle seats up to ${max} people.`)
    if (data.date && data.date < now.slice(0, 10)) error('date', 'Choose today or a later date.')
    else if (data.date && data.time && pickup <= now) error('time', 'Choose a future pickup time.')

    for (const question of packageQuestions(data.package)) {
      const value = data.answers[question.id]
      if (question.required && !value) {
        ctx.addIssue({
          code: 'custom',
          path: ['answers', question.id],
          message: `Enter ${question.label.toLowerCase()}.`,
        })
      }
    }
  })

// Keep input values as strings until the customer reviews or submits the trip.
/** @param {Values} data */
function buildBooking(data) {
  const { pickupPlace, dropoffPlace, ...booking } = data
  /** @type {Record<string, string>} */
  const answers = {}
  for (const { id } of packageQuestions(data.package)) {
    const answer = data.answers[id]?.trim()
    if (answer) answers[id] = answer
  }

  return {
    ...booking,
    passengers: Number(data.passengers),
    ...(pickupPlace && {
      pickupLatitude: pickupPlace.latitude,
      pickupLongitude: pickupPlace.longitude,
      pickupPlaceId: pickupPlace.placeId,
    }),
    ...(dropoffPlace && {
      dropoffLatitude: dropoffPlace.latitude,
      dropoffLongitude: dropoffPlace.longitude,
      dropoffPlaceId: dropoffPlace.placeId,
    }),
    stops: data.stops.map(({ address, place }) => ({ address, ...place })),
    answers,
  }
}

// ── BOOKING FORM ────────────────────────────────────────────────────────────

/** @typedef {ReturnType<typeof buildBooking>} Booking */
/** @typedef {{ onSubmit?: (booking: Booking) => unknown }} BookingProps */
/** @typedef {Pick<URLSearchParams, 'get'>} Query */

// PickupLocation already writes these values as hidden inputs for GET forms.
/** @param {Query | FormData} source @param {string} name */
function readPlace(source, name) {
  const latitude = String(source.get(`${name}Latitude`) ?? '').trim()
  const longitude = String(source.get(`${name}Longitude`) ?? '').trim()
  const placeId = String(source.get(`${name}PlaceId`) ?? '').trim()
  if (
    !latitude ||
    !longitude ||
    !(Math.abs(Number(latitude)) <= 90 && Math.abs(Number(longitude)) <= 180)
  )
    return
  return { latitude, longitude, placeId }
}

/** @param {Query} query */
function initialBooking(query) {
  const vehicle = query.get('vehicle') || query.get('vehicleSlug') || ''
  const pkg = query.get('package') || query.get('packageSlug') || ''
  const pickup = query.get('pickup')?.trim() || ''
  const date = query.get('date') || ''
  const passengers = query.get('passengers') || ''

  return {
    ...defaultValues,
    vehicle: vehicles.some(([slug]) => slug === vehicle) ? vehicle : '',
    package: trip.showPackages && Object.hasOwn(packageList, pkg) ? pkg : '',
    pickup,
    pickupPlace: pickup ? readPlace(query, 'pickup') : undefined,
    date: z.iso.date().safeParse(date).success ? date : '',
    passengers: /^[1-9]\d*$/.test(passengers) ? passengers : '',
  }
}

/** @param {ReturnType<typeof buildBooking>} booking */
async function sendQuote(booking) {
  const response = await fetch('/api/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  })
  if (!response.ok) throw new Error('Quote request failed')
  return response.json()
}

/** @param {BookingProps} props */
export default function BookingForm(props = {}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="py-10 text-center">
          Loading booking form…
        </p>
      }
    >
      <BookingFromUrl onSubmit={sendQuote} {...props} />
    </Suspense>
  )
}

/** @param {BookingProps} props */
function BookingFromUrl(props) {
  const query = useSearchParams()
  const params = query ?? new URLSearchParams()
  return <BookingSteps key={params.toString()} query={params} {...props} />
}

/** @param {BookingProps & { query: Query }} props */
function BookingSteps({ onSubmit, query }) {
  const stepper = useStepper()
  const { Component, title, fields } = stepper.current
  const [initialValues] = useState(() => initialBooking(query))
  const form = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
  })
  const heading = useRef(/** @type {HTMLHeadingElement | null} */ (null))
  const previousStep = useRef(stepper.index)
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [previewed, setPreviewed] = useState(false)

  useEffect(() => {
    if (previousStep.current !== stepper.index || sent) heading.current?.focus()
    previousStep.current = stepper.index
  }, [stepper.index, sent])

  // Save selected places before the controls unmount, in either direction.
  /** @param {HTMLFormElement | null} element */
  function savePlaces(element) {
    if (!element || stepper.current.id !== 'details') return
    const values = new FormData(element)
    const pickup = readPlace(values, 'pickup')
    const dropoff = readPlace(values, 'dropoff')
    if (pickup) form.setValue('pickupPlace', pickup)
    if (dropoff) form.setValue('dropoffPlace', dropoff)
    form.getValues('stops').forEach((_, index) => {
      const selected = readPlace(values, `stops.${index}.address`)
      if (selected) form.setValue(`stops.${index}.place`, selected)
    })
  }

  /** @param {Values} data */
  async function submit(data) {
    const booking = buildBooking(data)
    if (!onSubmit) {
      if (process.env.NODE_ENV === 'development') {
        console.log(booking)
        setPreviewed(true)
      }
      return
    }
    const result = await onSubmit(booking)
    const failed =
      result &&
      typeof result === 'object' &&
      (('ok' in result && result.ok === false) || ('success' in result && result.success === false))
    if (result === false || failed) {
      throw new Error('Booking request failed')
    }
    setSent(true)
  }

  /** @param {import('react-hook-form').FieldErrors<Values>} errors */
  async function showErrors(errors) {
    const step = steps.find(step => step.fields.some(name => errors[name]))
    if (step) await stepper.goTo(step.id)
  }

  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  async function handleContinue(event) {
    event.preventDefault()
    if (busy.current || sent) return
    busy.current = true
    setPending(true)
    form.clearErrors('root')

    try {
      savePlaces(event.currentTarget)
      if (stepper.isLast) await form.handleSubmit(submit, showErrors)()
      else if (await form.trigger([...fields], { shouldFocus: true })) await stepper.next()
    } catch {
      form.setError('root', { message: messages.failure })
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return (
    <Section>
      <FormProvider {...form}>
        <form
          style={theme}
          noValidate
          onSubmit={handleContinue}
          onChange={() => setPreviewed(false)}
          className="mx-auto w-full max-w-5xl"
        >
          {!sent && <BookingProgress currentIndex={stepper.index} />}

          <div className="rounded-lg border border-(--booking-border) bg-(--booking-background) p-5 sm:p-8">
            <h2
              ref={heading}
              tabIndex={-1}
              className="mb-6 scroll-mt-32 font-serif text-3xl text-(--booking-primary) outline-none"
            >
              {sent ? messages.successTitle : title}
            </h2>

            {sent ? <p>{messages.success}</p> : <Component stepper={stepper} pending={pending} />}
            {stepper.isLast && previewed && (
              <p role="status" className="mt-4 text-sm text-(--booking-muted)">
                Logged to the browser console. No request was sent.
              </p>
            )}
            <ErrorMessage name="root" />
          </div>

          {!sent && (
            <BookingNavigation
              savePlaces={savePlaces}
              stepper={stepper}
              pending={pending}
              canSend={Boolean(onSubmit)}
            />
          )}
        </form>
      </FormProvider>
    </Section>
  )
}

/** @param {{ currentIndex: number }} props */
function BookingProgress({ currentIndex }) {
  return (
    <ol aria-label="Booking progress" className="mb-8 flex">
      {steps.map((step, index) => {
        const completed = index < currentIndex
        const active = index === currentIndex
        const reached = completed || active

        return (
          <li
            key={step.id}
            aria-current={active ? 'step' : undefined}
            className="relative flex min-w-0 flex-1 flex-col items-center gap-2 text-center"
          >
            {index > 0 && (
              <div
                className={`absolute right-1/2 top-5 h-px w-full ${reached ? 'bg-(--booking-primary)' : 'bg-(--booking-border)'}`}
              />
            )}
            <span
              className={`relative z-10 flex size-10 items-center justify-center rounded-full border ${
                reached
                  ? 'border-(--booking-primary) bg-(--booking-primary) text-(--booking-onPrimary)'
                  : 'border-(--booking-border) bg-(--booking-background) text-(--booking-muted)'
              } ${active ? 'ring-4 ring-(--booking-selected)' : ''}`}
            >
              {completed ? (
                <>
                  <CheckIcon className="size-5" />
                  <span className="sr-only">Completed</span>
                </>
              ) : (
                index + 1
              )}
            </span>
            <span
              className={`text-xs font-medium sm:text-sm ${reached ? 'text-(--booking-primary)' : 'text-(--booking-muted)'}`}
            >
              {step.title}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/** @param {{ stepper: Stepper, pending: boolean, canSend: boolean, savePlaces: (form: HTMLFormElement | null) => void }} props */
function BookingNavigation({ stepper, pending, canSend, savePlaces }) {
  const { clearErrors } = useFormContext()
  const preview = !canSend && stepper.isLast
  const label = preview ? buttons.preview : buttons.submit

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        disabled={stepper.isFirst || pending}
        onClick={event => {
          savePlaces(event.currentTarget.form)
          clearErrors('root')
          stepper.prev()
        }}
        className={`${button} border border-(--booking-primary) text-(--booking-primary) hover:bg-(--booking-selected) ${stepper.isFirst ? 'invisible' : ''}`}
      >
        {buttons.back}
      </button>

      {preview && process.env.NODE_ENV !== 'development' ? (
        <p role="status" className="text-sm text-(--booking-muted)">
          Preview only. No request has been sent.
        </p>
      ) : (
        <button
          type="submit"
          disabled={pending}
          className={`${button} bg-(--booking-primary) text-(--booking-onPrimary) hover:bg-(--booking-hover)`}
        >
          {stepper.isLast ? (pending ? buttons.sending : label) : buttons.next}
        </button>
      )}
    </div>
  )
}

// ── SHARED FIELDS ───────────────────────────────────────────────────────────

/** @param {{ name: string }} props */
function ErrorMessage({ name }) {
  const { getFieldState, formState } = useFormContext()
  const { error } = getFieldState(name, formState)
  const message = error?.message || (error && 'root' in error && error.root?.message)
  if (!message) return null

  return (
    <p id={`${name}-error`} role="alert" className="mt-1 text-sm text-(--booking-error)">
      {message}
    </p>
  )
}

/** @param {{ name: FieldName, label: string, type?: string, placeholder?: string, rows?: number, min?: string | number, max?: string | number, step?: string | number, maxLength?: number, autoComplete?: string, required?: boolean }} props */
function Field({ name, label, type = 'text', rows, ...props }) {
  const { register, getFieldState, formState } = useFormContext()
  const { invalid } = getFieldState(name, formState)
  const control = {
    ...register(name),
    ...props,
    id: name,
    className: input,
    'aria-invalid': invalid,
    'aria-describedby': invalid ? `${name}-error` : undefined,
  }

  return (
    <div className="min-w-0">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea {...control} rows={rows || 3} />
      ) : (
        <input {...control} type={type} />
      )}
      <ErrorMessage name={name} />
    </div>
  )
}

/** @param {{ name: 'vehicle', value: string, children: import('react').ReactNode }} props */
function Choice({ name, value, children }) {
  const { register } = useFormContext()

  return (
    <label className="relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-(--booking-border) p-5 text-center transition-colors hover:border-(--booking-primary) has-checked:border-(--booking-primary) has-checked:bg-(--booking-selected) has-checked:ring-1 has-checked:ring-(--booking-primary) focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-(--booking-primary)">
      <input
        type="radio"
        value={value}
        {...register(name)}
        className="peer sr-only"
        aria-describedby={`${name}-error`}
      />
      <CheckIcon className="absolute right-2 top-2 hidden size-5 text-(--booking-primary) peer-checked:block" />
      {children}
    </label>
  )
}

function Vehicle() {
  const { setValue, register, clearErrors } = useBookingForm()
  if (!vehicles.length) return <p>{messages.noVehicles}</p>

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="sr-only">Choose a vehicle</legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map(([slug, car]) => (
            <Choice key={slug} name="vehicle" value={slug}>
              {trip.showVehicleImages && car.thumbnailImage && (
                <Image
                  src={car.thumbnailImage}
                  alt=""
                  width={400}
                  height={180}
                  className="h-28 w-full object-contain"
                />
              )}
              <span className="font-serif text-xl text-(--booking-primary)">{car.model}</span>
              {car.passengers && (
                <span className="text-sm text-(--booking-muted)">
                  {car.passengers} passengers
                </span>
              )}
            </Choice>
          ))}
        </div>
        <ErrorMessage name="vehicle" />
      </fieldset>

      {trip.showPackages && (
        <div>
          <label htmlFor="package" className="text-sm font-medium">
            Package (optional)
          </label>
          <select
            id="package"
            className={input}
            {...register('package', {
              onChange: () => {
                setValue('answers', {})
                clearErrors('answers')
              },
            })}
          >
            <option value="">No package</option>
            {Object.entries(packages).map(([slug, pkg]) => (
              <option key={slug} value={slug}>
                {pkg.title}
              </option>
            ))}
          </select>
          <ErrorMessage name="package" />
        </div>
      )}
    </div>
  )
}

/** @returns {import('react-hook-form').UseFormReturn<Values>} */
function useBookingForm() {
  return useFormContext()
}

// The optional props in PickupLocation.jsx default to undefined. Describe
// its controlled interface here so editors can check the bindings below.
/**
 * @typedef {object} LocationProps
 * @property {string} [name]
 * @property {string} [id]
 * @property {string} [value]
 * @property {string} [placeholder]
 * @property {boolean} [invalid]
 * @property {string} [describedBy]
 * @property {(text: string) => void} [onValueChange]
 * @property {() => void} [onBlur]
 * @property {(node: HTMLInputElement | null) => void} [inputRef]
 */
const PickupLocation = /** @type {import('react').ComponentType<LocationProps>} */ (PickupLocationInput)

/**
 * One controlled autocomplete for pickup, drop-off and all intermediate stops.
 * @param {{name: 'pickup' | 'dropoff' | `stops.${number}.address`, label: string, placeName: 'pickupPlace' | 'dropoffPlace' | `stops.${number}.place`}} props
 */
function LocationField({ name, label, placeName }) {
  const { control, setValue } = useBookingForm()
  const { field, fieldState } = useController({ control, name })

  return (
    <div className="min-w-0">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      <div
        className={`${input} focus-within:outline-2 focus-within:outline-(--booking-primary)`}
        aria-invalid={fieldState.invalid}
      >
        <PickupLocation
          name={field.name}
          id={name}
          value={field.value ?? ''}
          placeholder={trip.addressPlaceholder}
          inputRef={field.ref}
          onBlur={field.onBlur}
          onValueChange={text => {
            setValue(placeName, undefined)
            field.onChange(text)
          }}
          invalid={fieldState.invalid}
          describedBy={fieldState.invalid ? `${name}-error` : undefined}
        />
      </div>
      <ErrorMessage name={name} />
    </div>
  )
}

function TripDetails() {
  const { control } = useBookingForm()
  const [vehicle, pkg] = useWatch({ control, name: ['vehicle', 'package'] })
  const max = capacity(vehicle)

  return (
    <div className="space-y-5">
      <div className={grid}>
        <Field name="date" label="Pickup date" type="date" min={localNow().slice(0, 10)} />
        <Field name="time" label={`Pickup time (${trip.timeZoneLabel})`} type="time" />
        <Field
          name="passengers"
          label={max ? `Passengers (up to ${max})` : 'Passengers'}
          type="number"
          min="1"
          max={max}
          step="1"
        />
      </div>

      <LocationField name="pickup" placeName="pickupPlace" label="Pickup location" />
      <Stops />
      <LocationField name="dropoff" placeName="dropoffPlace" label="Drop-off location" />

      {packageQuestions(pkg).map(question => (
        <Field
          key={question.id}
          name={`answers.${question.id}`}
          label={question.required ? question.label : `${question.label} (optional)`}
          type={question.type}
          placeholder={question.placeholder}
          required={question.required}
          maxLength={500}
        />
      ))}
      <Field
        type="textarea"
        name="notes"
        label="Special requests (optional)"
        maxLength={trip.maxNotes}
      />
    </div>
  )
}

function Stops() {
  const { control } = useBookingForm()
  const { fields, append, move, remove } = useFieldArray({ control, name: 'stops' })
  const dragged = useRef(/** @type {number | null} */ (null))

  return (
    <div className="space-y-3">
      {fields.map((stop, index) => (
        <div
          key={stop.id}
          className="flex items-end gap-2"
          onDragOver={event => event.preventDefault()}
          onDrop={event => {
            event.preventDefault()
            if (dragged.current !== null) move(dragged.current, index)
            dragged.current = null
          }}
        >
          <div className="min-w-0 flex-1">
            <LocationField
              name={`stops.${index}.address`}
              placeName={`stops.${index}.place`}
              label={`Stop ${index + 1}`}
            />
          </div>

          <div className="flex items-center gap-1 pb-1 text-(--booking-primary)">
            <span
              draggable
              onDragStart={event => {
                dragged.current = index
                event.dataTransfer.setData('text/plain', String(index))
              }}
              onDragEnd={() => {
                dragged.current = null
              }}
              aria-hidden="true"
              className="hidden cursor-grab select-none px-1 text-lg sm:block"
            >
              ⠿
            </span>
            {[
              {
                Icon: ArrowUpIcon,
                label: 'Move up',
                action: () => move(index, index - 1),
                disabled: index === 0,
              },
              {
                Icon: ArrowDownIcon,
                label: 'Move down',
                action: () => move(index, index + 1),
                disabled: index === fields.length - 1,
              },
              { Icon: XMarkIcon, label: 'Remove', action: () => remove(index), disabled: false },
            ].map(({ Icon, label, action, disabled }) => (
              <button
                key={label}
                type="button"
                aria-label={`${label} stop ${index + 1}`}
                onClick={action}
                disabled={disabled}
                className="cursor-pointer rounded p-2 hover:bg-(--booking-selected) disabled:cursor-default disabled:opacity-25"
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ address: '' })}
        className="flex cursor-pointer items-center gap-2 py-1 text-sm font-medium text-(--booking-primary) hover:underline"
      >
        <PlusIcon className="size-4" />
        {buttons.addStop}
      </button>
      <ErrorMessage name="stops" />
    </div>
  )
}

function Contact() {
  return (
    <div className={grid}>
      <Field name="firstName" label="First name" autoComplete="given-name" />
      <Field name="lastName" label="Last name" autoComplete="family-name" />
      <Field name="email" label="Email" type="email" autoComplete="email" />
      <Field name="phone" label="Phone" type="tel" autoComplete="tel" />
    </div>
  )
}

/** @param {{ stepper: Stepper, pending: boolean }} props */
function Review({ stepper, pending }) {
  const { getValues, clearErrors } = useBookingForm()
  const data = buildBooking(getValues())

  /** @type {Record<string, (string | number | undefined)[][]>} */
  const rows = {
    vehicle: [
      ['Vehicle', fleet[data.vehicle]?.model],
      ['Package', packageList[data.package]?.title],
    ],
    details: [
      ['Pickup', `${data.date} at ${data.time} ${trip.timeZoneLabel}`],
      ['Passengers', data.passengers],
      ['From', data.pickup],
      ...data.stops.map((stop, index) => [`Stop ${index + 1}`, stop.address]),
      ['To', data.dropoff],
      ...packageQuestions(data.package).map(({ id, label }) => [label, data.answers[id]]),
      ['Special requests', data.notes],
    ],
    contact: [
      ['Name', `${data.firstName} ${data.lastName}`],
      ['Email', data.email],
      ['Phone', data.phone],
    ],
  }

  return (
    <div className="divide-y divide-(--booking-border)">
      {steps.slice(0, -1).map(({ id, title }) => (
        <section key={id} className="py-5 first:pt-0">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-serif text-xl text-(--booking-primary)">{title}</h3>
            <button
              type="button"
              disabled={pending}
              aria-label={`${buttons.edit} ${title}`}
              onClick={() => {
                clearErrors('root')
                stepper.goTo(id)
              }}
              className="cursor-pointer text-sm text-(--booking-primary) underline underline-offset-4"
            >
              {buttons.edit}
            </button>
          </div>
          <dl className="space-y-2 text-sm">
            {rows[id].map(([label, value]) =>
              value ? (
                <div key={label} className="grid gap-1 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-(--booking-muted)">{label}</dt>
                  <dd className="min-w-0 whitespace-pre-wrap wrap-anywhere">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </section>
      ))}
      <p className="pt-5 text-sm text-(--booking-muted)">{messages.review}</p>
    </div>
  )
}
