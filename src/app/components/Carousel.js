'use client'

import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import {
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline'

export default function Carousel({
  cards = [],
  autoScroll = true,
  speed = 0.7,
  wheelAxis = 'x',
}) {
  const plugins = [
    WheelGesturesPlugin({
      forceWheelAxis: wheelAxis,
    }),
  ]

  if (autoScroll) {
    plugins.push(
      AutoScroll({
        speed,
        startDelay: 800,
      })
    )
  }

  const [ref, api] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      dragThreshold: 15,
      focus: false,
    },
    plugins
  )

  const buttonStyle = `
    flex size-10 shrink-0 cursor-pointer
    items-center justify-center rounded-full
    border border-[#092477] text-[#092477]
    transition-colors hover:bg-[#092477]
    hover:text-white
  `

  return (
    <section className="flex w-full items-center gap-2">

      {/* Previous Button */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => api?.goToPrev()}
        className={buttonStyle}
      >
        <ChevronLeftIcon className="size-5" />
      </button>

      {/* Carousel */}
      <div
        ref={ref}
        className="min-w-0 flex-1 overflow-hidden touch-pan-y"
      >
        <div className="flex items-stretch">
          {cards.map((card, index) => (
            <div
              key={card.key ?? index}
              className="flex min-w-0 shrink-0 basis-full p-3 sm:basis-[85%] md:basis-[52%] xl:basis-[32%]"
            >
              {card}
            </div>
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => api?.goToNext()}
        className={buttonStyle}
      >
        <ChevronRightIcon className="size-5" />
      </button>

    </section>
  )
}
