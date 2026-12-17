import { z } from 'zod'
import { createHash } from 'node:crypto'
import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'

const field = (max) => z.string().trim().min(1).max(max)

const schema = z.object({
  firstName: field(60),
  lastName: field(60),
  email: z.string().trim().max(254).email(),
  phone: field(40)
    .regex(/^\+?[\d ().-]+$/)
    .refine((v) => /^\d{10,15}$/.test(v.replace(/\D/g, ''))),
  vehicle: field(100).refine(
    (v) => Object.hasOwn(cars, v) && cars[v].inService !== false,
  ),
  package: z
    .string()
    .max(100)
    .refine((v) => !v || Object.hasOwn(packages, v))
    .default(''),
  date: z.iso.date(),
  time: z.iso.time({ precision: -1 }),
  passengers: z.number().int().positive(),
  pickup: field(250),
  dropoff: field(250),
  stops: z
    .array(z.object({ address: field(250) }))
    .max(50)
    .default([]),
  answers: z.record(field(80), z.string().max(1500)).default({}),
  notes: z.string().trim().max(1500).default(''),
})

function escape(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function message(b, internal) {
  const [hour, minute] = b.time.split(':')

  const date = new Date(b.date).toLocaleDateString('en-US', {
    dateStyle: 'full',
    timeZone: 'UTC',
  })

  const rows = [
    ['Name', b.firstName + ' ' + b.lastName],
    ['Email', b.email],
    ['Phone', b.phone],
    ['Vehicle', cars[b.vehicle].model],
    ['Occasion', b.package && packages[b.package].title],
    ['Date', date],
    [
      'Pickup time',
      (Number(hour) % 12 || 12) +
        ':' +
        minute +
        (+hour >= 12 ? ' PM' : ' AM') +
        ' PT',
    ],
    ['Passengers', b.passengers],
    ['Pickup location', b.pickup],
    ...b.stops.map(({ address }, i) => [
      'Stop ' + (i + 1),
      address,
    ]),
    ['Drop-off location', b.dropoff],
    ...Object.entries(b.answers).map(([key, value]) => [
      key
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/^./, (s) => s.toUpperCase()),
      value,
    ]),
    ['Special requests', b.notes],
  ].filter(([, v]) => v)

  const title = internal
    ? 'New quote request'
    : 'Quote request received'

  const intro = internal
    ? 'Please contact the customer with pricing and availability.'
    : `Hi ${b.firstName},\n\nThank you for requesting a quote from Elite Limousine! We’ll review your trip details and contact you at ${b.phone} or ${b.email} with pricing and availability.`

  const footer =
    'Your reservation is pending confirmation of pricing and availability.'

  const text = [
    title,
    intro,
    'Your trip details',
    rows.map(([k, v]) => k + ': ' + v).join('\n'),
    internal ? '' : footer,
    'Elite Limousine',
  ].join('\n\n')

  const html = `
    <div style="max-width:600px;margin:auto;color:#07132d;font:16px/1.5 Arial,sans-serif">
      <div style="background:#07132d;color:white;padding:20px;font:24px Georgia,serif">
        Elite Limousine
      </div>

      <div style="padding:20px">
        <h2 style="color:#092477">${title}</h2>

        <p>${escape(intro).replaceAll('\n', '<br>')}</p>

        <h3>Trip details</h3>

        <table style="width:100%;border-collapse:collapse;font:14px Arial,sans-serif">
          ${rows.map(([k, v]) => `
            <tr>
              <th align="left" style="padding:10px;border-bottom:1px solid #ddd;vertical-align:top">
                ${escape(k)}
              </th>
              <td style="padding:10px;border-bottom:1px solid #ddd;overflow-wrap:anywhere;white-space:pre-wrap">
                ${escape(v)}
              </td>
            </tr>
          `).join('')}
        </table>

        ${internal ? '' : `
          <p>${footer}</p>
          <p>We look forward to making your occasion special!</p>
        `}

        <strong>Elite Limousine</strong>
      </div>
    </div>
  `

  return {
    subject: title + ' | Elite Limousine',
    html,
    text,
  }
}

const fail = (error, status) =>
  Response.json({ ok: false, error }, { status })

export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return fail('Expected JSON', 415)
  }

  const body = await request.text()

  if (body.length > 40000) {
    return fail('Request too large', 413)
  }

  let parsed

  try {
    parsed = JSON.parse(body)
  } catch {
    return fail('Invalid JSON', 400)
  }

  const result = schema.safeParse(parsed)

  if (!result.success) {
    return fail('Invalid trip or contact details', 400)
  }

  const b = result.data

  // Server-side environment variables
  const key = process.env.RESEND_API_KEY?.trim()
  const sender = process.env.QUOTE_FROM?.trim()
  const inbox = process.env.QUOTE_INBOX?.trim()
  const live = process.env.QUOTE_EMAIL_MODE?.trim() === 'live'

  // Validate email configuration
  const configuration = {
    RESEND_API_KEY: !!key,
    QUOTE_FROM: z.email().safeParse(sender).success,
    QUOTE_INBOX: z.email().safeParse(inbox).success,
  }

  if (Object.values(configuration).includes(false)) {
    console.error('Invalid email configuration:', configuration)

    return fail('Email is not configured', 500)
  }

  if (live && /@(?:[^@.]+\.)*resend\.dev$/i.test(sender)) {
    return fail('Use a verified sender domain for live email', 500)
  }

  const from = `Elite Limousine <${sender}>`

  // Live mode sends both emails.
  // Preview mode sends only to the business inbox.
  const email = live
    ? [
        {
          from,
          to: [inbox],
          reply_to: b.email,
          ...message(b, true),
        },
        {
          from,
          to: [b.email],
          reply_to: inbox,
          ...message(b, false),
        },
      ]
    : {
        from,
        to: [inbox],
        ...message(b, false),
      }

  const payload = JSON.stringify(email)
  const endpoint = live ? '/emails/batch' : '/emails'

  try {
    const response = await fetch(
      `https://api.resend.com${endpoint}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': createHash('sha256')
            .update(payload)
            .digest('hex'),
        },
        body: payload,
        signal: AbortSignal.timeout(10000),
      }
    )

    const result = await response.json().catch(() => null)

    const accepted = live
      ? result?.data?.length === 2 &&
        result.data.every((item) => item?.id)
      : result?.id

    if (response.ok && accepted) {
      console.log('Quote emails accepted', {
        mode: live ? 'live' : 'preview',
        count: live ? 2 : 1,
      })

      return Response.json({
        ok: true,
        preview: !live,
      })
    }

    console.error('Resend rejected quote email', {
      endpoint,
      status: response.status,
      error: result?.name,
      requestId: response.headers.get('x-request-id'),
    })

  } catch (error) {
    console.error('Resend request failed', {
      endpoint,
      error: error.name,
    })
  }

  return fail('Could not send your request. Please try again.', 502)
}
