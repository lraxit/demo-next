'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { StarIcon } from '@heroicons/react/24/solid'
import Divider from './Divider'

export default function ReviewCard({
  profileImage,
  name = 'Anonymous',
  stars = 5,
  date,
  description = ''
}) {
  const [expanded, setExpanded] = useState(false)
  const [truncated, setTruncated] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const containerRef = useRef(null)
  const measureRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const measure = measureRef.current

    if (!container || !measure) return

    const check = () => {
      const lineHeight = parseFloat(
        getComputedStyle(measure).lineHeight
      )

      setTruncated(measure.scrollHeight > lineHeight * 5 + 1)
    }

    const observer = new ResizeObserver(check)

    observer.observe(container)
    observer.observe(measure)
    check()

    return () => observer.disconnect()
  }, [description])

  useEffect(() => {
    setImageFailed(false)
  }, [profileImage])

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase()

  return (
    <article className="group relative flex h-full w-full flex-1 flex-col overflow-hidden rounded-xl border border-[#B8C2D0]/70 bg-[#F8F7F4] p-6 shadow-sm transition-all duration-100  hover:shadow-lg">

      {/* Reviewer Information */}
      <div className="mb-5 flex items-center gap-3">

        {profileImage && !imageFailed ? (
          <img
            src={profileImage}
            alt=""
            onError={() => setImageFailed(true)}
            className="size-12 shrink-0 rounded-full border-2 border-[#B8C2D0] object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#B8C2D0] bg-[#092477] font-serif text-lg text-white">
            {initials}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-serif text-lg font-medium text-[#07132D]">
            {name}
          </h3>

          <p className="text-[10px] uppercase tracking-[0.15em] text-slate-500">
            {date &&
              new Date(date).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric'
              })}
          </p>
        </div>

        <img
          src="/images/Google_Favicon_2025.svg"
          alt="Google"
          className="size-5 shrink-0"
        />

      </div>

      {/* Rating */}
      <div className="relative mb-4 flex items-center gap-1"
           aria-label={`${stars} out of 5 stars`}>

        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon
            key={index}
            aria-hidden="true"
            className={`size-4 ${
              index < stars
                ? 'text-[#B89648]'
                : 'text-[#B8C2D0]'
            }`}
          />
        ))}

        {/* Decorative Quotation Mark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-5 select-none font-serif text-8xl leading-none text-[#092477]/10"
        >
          “
        </span>

      </div>

      <Divider w="100%" h="2px"/>

      {/* Review Content */}
      <div ref={containerRef} className="relative flex flex-1 flex-col">

        {/* Hidden Measurement */}
        <p
          ref={measureRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-x-0 top-0 whitespace-pre-wrap break-words font-serif text-base italic leading-7"
        >
          {description}
        </p>

        <p
          className={`whitespace-pre-wrap break-words font-serif text-base italic leading-7 text-[#171B24] ${
            expanded ? '' : 'line-clamp-5'
          }`}
        >
          {description}
        </p>

        {/* Read More */}
        {truncated && (
          <div className="mt-auto pt-5">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className="group/read flex cursor-pointer items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#092477]"
            >
              {expanded ? 'Read less' : 'Read more'}

              <ArrowRightIcon
                className={`size-3.5 transition-transform duration-200 ${
                  expanded
                    ? 'rotate-180'
                    : 'group-hover/read:translate-x-1'
                }`}
              />
            </button>
          </div>
        )}

      </div>

      
    </article>
  )
}
