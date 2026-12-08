'use client'

import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'

function Field({
  name,
  label,
  register,
  errors,
  rules = {},
  options,
  multiline,
  ...props
}) {
  const id = useId()
  const error = errors[name]

  const inputProps = {
    id,
    ...props,
    ...register(name, rules),
    'aria-required': Boolean(rules.required),
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    className: `
      mt-2 w-full rounded-xl border bg-white px-4 py-3
      text-zinc-900 outline-none focus:ring-2 focus:ring-amber-500
      ${error ? 'border-red-500' : 'border-zinc-300'}
    `,
  }

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-zinc-800">
        {label}
        {rules.required && <span className="ml-1 text-red-600">*</span>}
      </label>

      {options ? (
        <select {...inputProps}>
          {options.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea {...inputProps} rows={4} />
      ) : (
        <input {...inputProps} />
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-sm text-red-600"
        >
          {error.message}
        </p>
      )}
    </div>
  )
}

const requiredText = (label, max = 150) => ({
  required: `${label} is required`,
  setValueAs: value =>
    typeof value === 'string' ? value.trim() : value,
  maxLength: {
    value: max,
    message: `Use ${max} characters or fewer`,
  },
})

export default function RunInformationForm({ onSubmit }) {
  const [status, setStatus] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'all',
    shouldUnregister: true,
    defaultValues: {
      serviceType: 'one-way',
      pickupType: 'home',
      vehicle: '',
      passengers: 1,
      luggage: 0,
    },
  })

  const serviceType = watch('serviceType')
  const pickupType = watch('pickupType')

  const field = { register, errors }
  const grid = 'grid gap-5 sm:grid-cols-2'

  async function submitRun(data) {
    setStatus('')
    clearErrors('root')

    try {
      if (onSubmit) {
        await onSubmit(data)
        setStatus(
          'Your request has been sent. Your reservation still needs confirmation.'
        )
      } else {
        console.log('Run information:', data)
        setStatus(
          'Preview only: your run details were logged to the console. No request was sent.'
        )
      }
    } catch {
      setError('root', {
        message: 'Your request could not be sent. Please try again.',
      })
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <form
        noValidate
        onSubmit={handleSubmit(submitRun)}
        onChange={() => setStatus('')}
        className="space-y-8 rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm sm:p-8"
      >
        <header>
          <h1 className="text-3xl font-semibold">Run information</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Tell us about your trip. Fields marked * are required.
          </p>
        </header>

        <fieldset className="space-y-5" disabled={isSubmitting}>
          <legend className="mb-4 text-lg font-semibold">
            Contact information
          </legend>

          <div className={grid}>
            <Field
              {...field}
              name="firstName"
              label="First name"
              autoComplete="given-name"
              rules={requiredText('First name', 35)}
            />

            <Field
              {...field}
              name="lastName"
              label="Last name"
              autoComplete="family-name"
              rules={requiredText('Last name', 50)}
            />

            <Field
              {...field}
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              rules={{
                ...requiredText('Email', 100),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              }}
            />

            <Field
              {...field}
              name="phone"
              label="Mobile phone"
              type="tel"
              autoComplete="tel"
              placeholder="(530) 555-0123"
              rules={{
                ...requiredText('Mobile phone', 30),
                validate: value =>
                  (
                    /^[+\d\s().-]+$/.test(value) &&
                    /^\d{10,15}$/.test(value.replace(/\D/g, ''))
                  ) || 'Enter a phone number with 10–15 digits',
              }}
            />
          </div>
        </fieldset>

        <fieldset className="space-y-5" disabled={isSubmitting}>
          <legend className="mb-4 text-lg font-semibold">
            Trip details
          </legend>

          <div className={grid}>
            <Field
              {...field}
              name="serviceType"
              label="Service type"
              rules={{ required: 'Select a service type' }}
              options={[
                ['one-way', 'One-way transfer'],
                ['round-trip', 'Round trip'],
                ['hourly', 'Hourly charter'],
              ]}
            />

            <Field
              {...field}
              name="occasion"
              label="Occasion (optional)"
              placeholder="Wedding, prom, business, airport…"
              rules={{
                maxLength: {
                  value: 100,
                  message: 'Use 100 characters or fewer',
                },
              }}
            />

            <Field
              {...field}
              name="pickupDate"
              label="Pickup date"
              type="date"
              rules={{
                required: 'Choose a pickup date',
                deps:
                  serviceType === 'round-trip'
                    ? ['returnDate', 'returnTime']
                    : [],
              }}
            />

            <Field
              {...field}
              name="pickupTime"
              label="Pickup time"
              type="time"
              rules={{
                required: 'Choose a pickup time',
                deps:
                  serviceType === 'round-trip'
                    ? ['returnTime']
                    : [],
              }}
            />

            <Field
              {...field}
              name="passengers"
              label="Number of passengers"
              type="number"
              min={1}
              step={1}
              rules={{
                required: 'Enter the passenger count',
                valueAsNumber: true,
                min: {
                  value: 1,
                  message: 'At least one passenger is required',
                },
                validate: value =>
                  Number.isInteger(value) || 'Enter a whole number',
              }}
            />

            <Field
              {...field}
              name="luggage"
              label="Number of bags"
              type="number"
              min={0}
              step={1}
              rules={{
                required: 'Enter the number of bags, or 0',
                valueAsNumber: true,
                min: {
                  value: 0,
                  message: 'Enter 0 or more bags',
                },
                validate: value =>
                  Number.isInteger(value) || 'Enter a whole number',
              }}
            />

            <Field
              {...field}
              name="vehicle"
              label="Vehicle preference"
              options={[
                ['', 'Help me choose'],
                ['hummer-limousine', 'Hummer Limousine'],
                ['escalade-limousine', 'Escalade Limousine'],
                ['lincoln-limousine', 'Lincoln Limousine'],
                ['chrysler-limousine', 'Chrysler Limousine'],
                ['mercedes-limousine', 'Mercedes Limousine'],
                ['suv', 'SUV'],
                ['van', 'Van'],
                ['bus', 'Limo Bus'],
                ['bigbus', 'Large Limo Bus'],
              ]}
            />

            {serviceType === 'hourly' && (
              <Field
                {...field}
                name="hours"
                label="Estimated hours needed"
                type="number"
                min={1}
                step={0.5}
                rules={{
                  required: 'Enter how many hours you need',
                  valueAsNumber: true,
                  min: {
                    value: 1,
                    message: 'Enter at least one hour',
                  },
                  validate: value =>
                    (
                      Number.isFinite(value) &&
                      Number.isInteger(value * 2)
                    ) || 'Use half-hour increments',
                }}
              />
            )}
          </div>

          <p className="text-sm text-zinc-600">
            Enter times in the local time zone of each pickup location.
            Vehicle availability and capacity will be confirmed.
          </p>
        </fieldset>

        <fieldset className="space-y-5" disabled={isSubmitting}>
          <legend className="mb-4 text-lg font-semibold">
            Pickup and drop-off
          </legend>

          <Field
            {...field}
            name="pickupType"
            label="Pickup location type"
            rules={{ required: 'Select a pickup type' }}
            options={[
              ['home', 'Home'],
              ['business', 'Business / hotel'],
              ['airport', 'Airport'],
              ['other', 'Other'],
            ]}
          />

          <Field
            {...field}
            name="pickupLocation"
            label={
              pickupType === 'airport'
                ? 'Pickup airport'
                : 'Pickup address'
            }
            placeholder={
              pickupType === 'airport'
                ? 'Airport name or code, e.g. SMF'
                : 'Street address, city, state, ZIP'
            }
            rules={requiredText('Pickup location', 250)}
          />

          {pickupType === 'airport' && (
            <div className={grid}>
              <Field
                {...field}
                name="airline"
                label="Airline (optional)"
                placeholder="United Airlines"
                rules={{
                  maxLength: {
                    value: 100,
                    message: 'Use 100 characters or fewer',
                  },
                }}
              />

              <Field
                {...field}
                name="flightNumber"
                label="Arriving flight number (optional)"
                placeholder="UA 1234"
                rules={{
                  maxLength: {
                    value: 20,
                    message: 'Use 20 characters or fewer',
                  },
                }}
              />

              <Field
                {...field}
                name="arrivalDate"
                label="Flight arrival date (optional)"
                type="date"
              />

              <Field
                {...field}
                name="arrivalTime"
                label="Scheduled arrival time (optional)"
                type="time"
              />
            </div>
          )}

          <Field
            {...field}
            name="dropoffLocation"
            label="Drop-off address or airport"
            placeholder="Street address and city, or airport name/code"
            rules={requiredText('Drop-off location', 250)}
          />

          <Field
            {...field}
            name="stops"
            label="Additional stops (optional)"
            multiline
            placeholder="List each stop in order, including its full address."
            rules={{
              maxLength: {
                value: 1500,
                message: 'Use 1,500 characters or fewer',
              },
            }}
          />

          {serviceType === 'round-trip' && (
            <div className={grid}>
              <Field
                {...field}
                name="returnDate"
                label="Return pickup date"
                type="date"
                rules={{
                  required: 'Choose a return date',
                  deps: ['returnTime'],
                  validate: value =>
                    value >= getValues('pickupDate') ||
                    'Return date cannot be before pickup',
                }}
              />

              <Field
                {...field}
                name="returnTime"
                label="Return pickup time"
                type="time"
                rules={{
                  required: 'Choose a return time',
                  validate: value =>
                    `${getValues('returnDate')}T${value}` >
                      `${getValues('pickupDate')}T${getValues('pickupTime')}` ||
                    'Return pickup must be after the first pickup',
                }}
              />

              <p className="text-sm text-zinc-600 sm:col-span-2">
                The return trip reverses your pickup and drop-off
                locations. Use the notes below for changes.
              </p>
            </div>
          )}
        </fieldset>

        <fieldset disabled={isSubmitting}>
          <legend className="mb-4 text-lg font-semibold">
            Special requests
          </legend>

          <Field
            {...field}
            name="notes"
            label="Anything else we should know? (optional)"
            multiline
            placeholder="Accessibility needs, child seats, oversized luggage, timing details, or other requests…"
            rules={{
              maxLength: {
                value: 2000,
                message: 'Use 2,000 characters or fewer',
              },
            }}
          />
        </fieldset>

        {errors.root && (
          <p role="alert" className="text-sm text-red-600">
            {errors.root.message}
          </p>
        )}

        {status && (
          <p role="status" className="text-sm text-zinc-700">
            {status}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting
            ? 'Sending…'
            : onSubmit
              ? 'Request reservation'
              : 'Preview run details'}
        </button>

        <p className="text-center text-xs text-zinc-500">
          Submitting a request does not confirm a reservation.
        </p>
      </form>
    </div>
  )
}
