'use client'

import { useState, useRef } from 'react'

const defaultLocation = {
  lat: 39.7285,
  lon: -121.8375
}

export default function useLocation() {
  const [location, setLocation] = useState(defaultLocation)
  const [showPermission, setShowPermission] = useState(false)
  const [pending, setPending] = useState(false)

  const checked = useRef(false)
  const requesting = useRef(false)

  function requestLocation() {
    if (!navigator.geolocation || requesting.current) return

    requesting.current = true
    setPending(true)

    function finish() {
      requesting.current = false
      setPending(false)
      setShowPermission(false)
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const currentLocation = {
          lat: coords.latitude,
          lon: coords.longitude
        }

        setLocation(currentLocation)

        finish()
      },
      finish,
      {
        timeout: 10000,
        maximumAge: 300000
      }
    )
  }

  async function checkPermission() {
    if (checked.current || !navigator.geolocation) return

    checked.current = true

    try {
      const permission = await navigator.permissions.query({
        name: 'geolocation'
      })

      if (permission.state === 'granted') {
        requestLocation()
        return
      }

      if (permission.state === 'denied') return
    } catch {
      // Permissions API may not be supported
    }

    if (!sessionStorage.getItem('locationAsked')) {
      setShowPermission(true)
    }
  }

  function allowLocation() {
    sessionStorage.setItem('locationAsked', 'true')
    requestLocation()
  }

  function declineLocation() {
    sessionStorage.setItem('locationAsked', 'true')
    setShowPermission(false)
  }

  return {
    location,
    showPermission,
    pending,
    checkPermission,
    allowLocation,
    declineLocation
  }
}
