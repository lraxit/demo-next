'use client'

import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { packages } from '@/app/data/packages'
import { Section } from '@/app/components/Section'
import { PackageCard } from './PackageShared'

export function PackagePreview() {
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


        <div className="mt-8 flex flex-col gap-6">
          {entries.slice(0, visibleCount).map(([slug, pkg]) => (
            <PackageCard key={slug} slug={slug} pkg={pkg} />
          ))}

          {hasMore && (
            <div
              className="relative h-40 overflow-hidden select-none"
              aria-hidden="true"
              inert
            >
              <PackageCard
                slug={nextEntry[0]}
                pkg={nextEntry[1]}
              />

              <div className="absolute inset-0 bg-linear-to-b from-transparent to-stone-50" />
            </div>
          )}
        </div>

        {entries.length > 1 && (
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={visibleCount > 1}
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
