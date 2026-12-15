import { FlightByte } from 'flightbyte'

export const runtime = 'nodejs'

// Small per-instance cache and request throttle; neither is a global Vercel limit.
const cache = new Map()
const inFlight = new Map()
let windowStart = Date.now()
let calls = 0
const TTL = 5 * 60 * 1000

function reply(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

function clean(value, max = 100) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function endpoint(side) {
  const airport = side?.airport
  const scheduled = side?.times?.scheduledGate
  return {
    airport: airport?.name || airport?.iata || '',
    code: airport?.iata || '',
    terminal: side?.terminal || '',
    gate: side?.gate || '',
    // Preserve airport-local time. Never silently substitute runway or estimated time.
    date: scheduled?.local?.slice(0, 10) || '',
    time: scheduled?.local?.slice(11, 16) || '',
    timezone: airport?.timezone || scheduled?.timezone || '',
    scheduledUtc: scheduled?.utc || '',
  }
}

function normalize(flight) {
  return {
    flightNumber: `${flight.carrierCode || flight.carrier?.iata || ''}${flight.flightNumber || ''}`,
    date: flight.date,
    status: flight.status?.label || '',
    departure: endpoint(flight.departure), arrival: endpoint(flight.arrival),
    alternates: (flight.alternates || []).map(leg => ({
      origin: leg.departureIata, destination: leg.arrivalIata,
      flightId: leg.providerFlightId || '',
      time: leg.scheduledDepartureLocal || '',
    })),
  }
}

export async function POST(request) {
  // JSON-only, same-origin browser requests. The API key is never returned.
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return reply({ error: 'Request not allowed.' }, 403)
  if (!request.headers.get('content-type')?.includes('application/json')) return reply({ error: 'Send JSON.' }, 415)
  if (!process.env.FLIGHTBYTE_API_KEY) return reply({ error: 'Flight lookup is not configured. You can enter your flight details manually.' }, 503)

  let input
  try {
    const raw = await request.text()
    if (raw.length > 2000) return reply({ error: 'Request is too large.' }, 413)
    input = JSON.parse(raw)
  } catch {
    return reply({ error: 'Invalid request.' }, 400)
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reply({ error: 'Invalid request.' }, 400)
  const carrier = clean(input.carrier, 10).toUpperCase()
  const flightNumber = clean(input.flightNumber, 10).toUpperCase()
  const date = clean(input.date, 20)
  if (!/^(?=[A-Z0-9]*[A-Z])[A-Z0-9]{2,3}$/.test(carrier) || !/^\d{1,4}[A-Z]?$/.test(flightNumber)) return reply({ error: 'Enter an airline code (such as UA) and flight number (such as 1234).' }, 400)
  const parsedDate = new Date(`${date}T00:00:00Z`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) return reply({ error: 'Choose a valid flight departure date.' }, 400)
  const params = { carrier, flightNumber, date }
  for (const key of ['origin', 'destination']) {
    const value = clean(input[key], 10).toUpperCase()
    if (value && !/^[A-Z0-9]{3,4}$/.test(value)) return reply({ error: 'Invalid airport code.' }, 400)
    if (value) params[key] = value
  }
  if (input.flightId) {
    if (typeof input.flightId !== 'string' || input.flightId.length > 150) return reply({ error: 'Invalid flight selection.' }, 400)
    params.flightId = input.flightId
  }
  const key = JSON.stringify(params)
  const hit = cache.get(key)
  if (hit && hit.expires > Date.now()) return reply(hit.data)

  try {
    let pending = inFlight.get(key)
    if (!pending) {
      if (Date.now() - windowStart > 60_000) { calls = 0; windowStart = Date.now() }
      if (calls >= 10) return reply({ error: 'Too many lookups. Wait a minute or enter the details manually.' }, 429)
      calls++
      const client = new FlightByte({ apiKey: process.env.FLIGHTBYTE_API_KEY, timeoutMs: 10000 })
      pending = client.flights.get(params).then(flight => {
        // An overnight arrival can be tomorrow, but the flight's departure date must match.
        if (flight.date !== date) return { error: 'The returned flight did not match your departure date. Enter the details manually.', mismatch: true }
        const result = normalize(flight)
        if (cache.size >= 100) cache.delete(cache.keys().next().value)
        cache.set(key, { data: result, expires: Date.now() + TTL })
        return result
      }).finally(() => inFlight.delete(key))
      inFlight.set(key, pending)
    }
    const result = await pending
    return reply(result, result.mismatch ? 404 : 200)
  } catch (error) {
    if (error.status === 400 && error.legs?.length) {
      return reply({ error: 'Choose the matching route.', alternates: error.legs.map(leg => ({ origin: leg.origin, destination: leg.destination, flightId: leg.flightId || '', time: leg.scheduledDepartureLocal || '' })) }, 409)
    }
    if (error.status === 404) return reply({ error: 'No flight found for that date. Future flights may not be available yet; enter the details manually.' }, 404)
    if (error.status === 429 || error.status === 402) return reply({ error: 'Flight lookup allowance is currently unavailable. Please enter the details manually.' }, 429)
    if (error.status === 400) return reply({ error: 'That flight could not be matched. Check the airline code, number, and departure date.' }, 400)
    return reply({ error: 'Flight lookup is temporarily unavailable. Please enter the details manually.' }, 503)
  }
}
