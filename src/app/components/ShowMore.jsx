'use client'

import { useState, useEffect, useRef, Children, isValidElement } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

function useLimit(limit) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    function resize() {
      setWidth(window.innerWidth)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  if (typeof limit === 'number') return limit

  let count = limit.base ?? 3

  for (const [key, breakpoint] of Object.entries(breakpoints)) {
    if (width >= breakpoint && limit[key] !== undefined) {
      count = limit[key]
    }
  }

  return count
}

export default function ShowMore({
  children,
  limit = 3,
  textLimit = { base: 165, md: 300, lg: 600 },
  className = '',
  preview = true,
  previewHeight,
  fadeColor = 'to-stone-50',
}) {
  const [multiplier, setMultiplier] = useState(1)
  const scrollPosition = useRef(0)
  const restoreScroll = useRef(false)

  const isText = typeof children === 'string'
  const content = isText ? children : Children.toArray(children)

const isTextContent = isText || (
  Array.isArray(content) &&
  content.length > 0 &&
  content.every(child => isValidElement(child) && child.type === 'p')
)
  const count = useLimit(isText ? textLimit : limit) * multiplier
  const hasMore = content.length > count

  const height = previewHeight ?? (
    isTextContent ? 'max-h-12' : 'max-h-40'
  )

  useEffect(() => {
    if (multiplier === 1 && restoreScroll.current) {
      window.scrollTo({
        top: scrollPosition.current,
        behavior: 'instant',
      })

      restoreScroll.current = false
    }
  }, [multiplier])

  function handleToggle() {
    if (hasMore) {
      if (multiplier === 1) {
        scrollPosition.current = window.scrollY
      }

      setMultiplier(value => value * 2)
    } else {
      restoreScroll.current = true
      setMultiplier(1)
    }
  }

  return (
    <div>
      <div className={className}>
        {content.slice(0, count)}

        {preview && hasMore && (
          <div
            className={`relative overflow-hidden select-none ${height}`}
            aria-hidden="true"
            inert
          >
            {isText
              ? content.slice(count, count * 2)
              : content[count]}

            <div
              className={`absolute inset-0 bg-linear-to-b from-transparent ${fadeColor}`}
            />
          </div>
        )}
      </div>

      {(hasMore || multiplier > 1) && (
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={multiplier > 1}
          className={`relative z-10 mx-auto flex cursor-pointer items-center gap-2
            text-sm font-medium uppercase tracking-widest text-primary-dark
            transition-opacity hover:opacity-70
            ${hasMore && preview && !isTextContent ? '-mt-4' : 'mt-4'}`}
        >
          {hasMore
            ? isTextContent ? 'Read More' : 'Show More'
            : 'Show Less'}

          <ChevronDownIcon
            className={`size-5 transition-transform duration-300
              ${hasMore ? '' : 'rotate-180'}`}
          />
        </button>
      )}
    </div>
  )
}
