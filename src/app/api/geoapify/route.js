export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const text = searchParams.get('text')
  const apiKey = process.env.GEOAPIFY_KEY

  if (!apiKey) {
    return Response.json({ error: 'Geoapify is not configured' }, { status: 500 })
  }

  if (!text || text.length < 3) {
    return Response.json({ features: [] })
  }

  const params = new URLSearchParams({
    text,
    apiKey,
    filter: 'countrycode:us',
  })

  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/autocomplete?${params}`
    )

    return Response.json(await response.json(), {
      status: response.status,
    })
  } catch {
    return Response.json({ error: 'Location search failed' }, { status: 500 })
  }
}
