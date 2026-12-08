'use client'

import { useState, useLayoutEffect, useRef } from 'react'

export default function useDropdownPosition(open, suggestions) {
  const containerRef = useRef(null)
  const dropdownRef = useRef(null)

  const [upward, setUpward] = useState(false)
  const [maxHeight, setMaxHeight] = useState(300)

  useLayoutEffect(() => {
    if (!open) return

    function update() {
      if (!containerRef.current || !dropdownRef.current) return

      const rect = containerRef.current.getBoundingClientRect()

      const viewport = window.visualViewport
      const viewportTop = viewport?.offsetTop || 0
      const viewportHeight = viewport?.height || window.innerHeight

      const above = rect.top - viewportTop - 16
      const below = viewportTop + viewportHeight - rect.bottom - 16

      const desiredHeight = dropdownRef.current.scrollHeight
      const openUpward = below < desiredHeight && above > below

      setUpward(openUpward)
      setMaxHeight(Math.max(0, openUpward ? above : below))
    }

    update()

    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    window.visualViewport?.addEventListener('resize', update)
    window.visualViewport?.addEventListener('scroll', update)

    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
      window.visualViewport?.removeEventListener('resize', update)
      window.visualViewport?.removeEventListener('scroll', update)
    }
  }, [open, suggestions])

  return {
    containerRef,
    dropdownRef,
    upward,
    maxHeight
  }
}
