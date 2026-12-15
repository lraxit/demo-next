'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { packages } from '@/app/data/packages'
import ArrowLink from '@/app/components/ArrowLink'
import { Section, SectionLabel } from '@/app/components/Section'

function Card({ slug, pkg }) {
  return (
    <article className="overflow-hidden rounded-xl border border-divider bg-white shadow-sm md:grid md:grid-cols-3">
      <div className="relative min-h-64 bg-stone-100">
        <Image
          src={pkg.thumbnailImage}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-start p-6 md:col-span-2 md:p-8">
        <h2 className="font-serif text-3xl text-primary-dark">
          {pkg.title}
        </h2>

        <p className="mt-4 leading-relaxed text-slate-600">
          {pkg.description}
        </p>

        <div className="mt-auto pt-6">
          <ArrowLink href={`/packages/${slug}`}>
            Book Now
          </ArrowLink>
        </div>
      </div>
    </article>
  )
}

export default function PackagePreview() {
  const [visibleCount, setVisibleCount] = useState(1)

  const entries = Object.entries(packages)
  const hasMore = visibleCount < entries.length
  const nextEntry = entries[visibleCount]

  function handleToggle() {
    if (hasMore) {
      setVisibleCount(count =>
        Math.min(count + 3, entries.length)
      )
    } else {
      setVisibleCount(1)
    }
  }

  return (
    <div className="bg-stone-50">
      <Section>
        <SectionLabel>Make it an occasion</SectionLabel>

        <div className="flex flex-col gap-6">
          {entries.slice(0, visibleCount).map(([slug, pkg]) => (
            <Card key={slug} slug={slug} pkg={pkg} />
          ))}

          {hasMore && (
            <div className="relative">
              <div
                className="h-40 overflow-hidden select-none"
                inert
                aria-hidden="true"
              >
                <Card
                  slug={nextEntry[0]}
                  pkg={nextEntry[1]}
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-stone-50" />
            </div>
          )}
        </div>

        {entries.length > 1 && (
          <button
            type="button"
            onClick={handleToggle}
            className={`relative z-10 mx-auto flex cursor-pointer items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary-dark transition-opacity hover:opacity-70 ${
              hasMore ? '-mt-4' : 'mt-8'
            }`}
          >
            {hasMore ? 'Show More' : 'Show Less'}

            <ChevronDownIcon
              className={`size-5 transition-transform duration-300 ${
                hasMore ? '' : 'rotate-180'
              }`}
            />
          </button>
        )}
      </Section>
    </div>
  )
}
