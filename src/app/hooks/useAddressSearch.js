'use client'

import { useState, useEffect } from 'react'

export default function useAddressSearch(query, location, enabled = true) {
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const lat = location?.lat ?? 39.7285
  const lon = location?.lon ?? -121.8375

  useEffect(() => {
    setSuggestions([])
    setError(null)

    const text = query.trim()

    if (!enabled || text.length < 3) {
      setLoading(false)
      return
    }

    const controller = new AbortController()

    setLoading(true)

    async function search(type) {
      const params = new URLSearchParams({
        text,
        filter: 'countrycode:us',
        bias: `proximity:${lon},${lat}`,
        limit: '15',
        format: 'json',
        apiKey: process.env.NEXT_PUBLIC_GEOAPIFY_KEY
      })

      if (type) params.set('type', type)

      const response = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?${params}`,
        { signal: controller.signal }
      )

      if (!response.ok) {
        throw new Error('Location search failed')
      }

      const data = await response.json()

      return data.results || []
    }

    function normalize(value) {
      return (value || '').trim().toLowerCase()
    }

    function distance(place) {
      return Math.hypot(
        place.lat - lat,
        (place.lon - lon) *
          Math.cos(lat * Math.PI / 180)
      )
    }

    function sortResults(results) {
      const normalizedQuery = normalize(text)

      return results.sort((a, b) => {
        const aExact = normalize(a.name) === normalizedQuery
        const bExact = normalize(b.name) === normalizedQuery

        // Prioritize exact business name matches
        if (aExact !== bExact) {
          return aExact ? -1 : 1
        }

        // Prioritize nearby locations
        const confidenceDifference = (b.rank?.confidence ?? 0) - (a.rank?.confidence ?? 0)
        if (Math.abs(confidenceDifference) > 0.1) return confidenceDifference
        return distance(a) - distance(b)
      })
    }

    const timer = setTimeout(async () => {
      try {
        let results = await search()

        // Include business results for non-numeric searches
        if (
          !/^\d/.test(text) &&
          !results.some(result => result.result_type === 'amenity')
        ) {
          try {
            const places = await search('amenity')
            results = [...places, ...results]
          } catch (error) {
            if (controller.signal.aborted) return
          }
        }

        // Remove duplicate locations
        results = [
          ...new Map(
            results.map(place => [
              place.place_id || place.formatted,
              place
            ])
          ).values()
        ]

        // Sort results by relevance and proximity
        results = sortResults(results)

        if (!controller.signal.aborted) {
          setSuggestions(results.slice(0, 5))
        }

      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }

  }, [query, lat, lon, enabled])

  return { suggestions, loading, error }
}
