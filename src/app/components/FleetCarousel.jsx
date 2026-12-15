'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Fade from 'embla-carousel-fade'
import {
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline'

export default function FleetCarousel({
  images = [],
  alt = 'Fleet vehicle'
}) {
  const [selected, setSelected] = useState(0)

  const [ref, api] = useEmblaCarousel(
    { loop: true },
    [Fade()]
  )

  useEffect(() => {
    if (!api) return

    const onSelect = () => setSelected(api.selectedSnap())

    onSelect()

    api.on('select', onSelect)
    api.on('reinit', onSelect)

    return () => {
      api.off('select', onSelect)
      api.off('reinit', onSelect)
    }
  }, [api])

  const buttonStyle = `
    flex size-10 shrink-0 cursor-pointer
    items-center justify-center rounded-full
    border border-primary text-primary
    transition-colors hover:bg-primary hover:text-white
  `

  if (!images.length) return null

  return (
    <section className="flex w-full flex-col gap-4">

      {/* Main Carousel */}
      <div
        ref={ref}
        className="overflow-hidden rounded-xl border border-divider bg-stone-50"
      >
        <div className="flex touch-pan-y">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative aspect-video min-w-0 shrink-0 basis-full"
            >
              <Image
                src={src}
                alt={`${alt} - ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {images.length > 1 && (
        <div className="flex items-center gap-3">

          <button
            type="button"
            aria-label="Previous image"
            onClick={() => api?.goToPrev()}
            className={buttonStyle}
          >
            <ChevronLeftIcon className="size-5" />
          </button>

          {/* Thumbnails */}
          <div className="flex min-w-0 flex-1 gap-3 overflow-x-auto">
            {images.map((src, index) => (
              <button
                key={index}
                type="button"
                aria-label={`View image ${index + 1}`}
                aria-pressed={selected === index}
                onClick={() => api?.goTo(index)}
                className={`
                  relative aspect-video min-w-24 flex-1
                  cursor-pointer overflow-hidden rounded-lg
                  border-2 bg-stone-50 transition-all
                  ${selected === index
                    ? 'border-primary'
                    : 'border-divider opacity-60 hover:opacity-100'
                  }
                `}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-contain"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={() => api?.goToNext()}
            className={buttonStyle}
          >
            <ChevronRightIcon className="size-5" />
          </button>

        </div>
      )}
    </section>
  )
}
