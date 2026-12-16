import Image from 'next/image'
import ArrowLink from './ArrowLink'
import { Section, SectionLabel, SectionHeading, SectionText } from '@/app/components/Section'

export function PackageQuestion() {
  return (
    <main>
      <div className="bg-primary-dark text-white">
        <Section>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-serif text-4xl">Planning something else?</h2>

              <p className="mt-4 max-w-2xl text-white/80">
                Let us help arrange transportation for your next occasion, wherever it may take you.
              </p>
            </div>

            <ArrowLink href="/book" className="shrink-0">
              Book Now
            </ArrowLink>
          </div>
        </Section>
      </div>
    </main>
  )
}

export function PackageHeader() {
  return (
    <main>
      <Section>
        <SectionLabel>Our Packages</SectionLabel>

        <SectionHeading title={'Make it an'} subtitle={'occasion'} />

        <SectionText>
          Whether you're celebrating a special occasion, traveling for business, or enjoying a night out with friends,
          we offer transportation for every occasion.
        </SectionText>
      </Section>
    </main>
  )
}

export function PackageCard({ slug, pkg }) {
  return (
    <article className="overflow-hidden rounded-xl border border-divider bg-white shadow-sm md:grid md:grid-cols-3">
      <div className="relative min-h-64 bg-stone-100">
        <Image
          src={pkg.thumbnailImage}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
          loading="eager"
        />
      </div>

      <div className="flex flex-col items-start p-6 md:col-span-2 md:p-8">
        <h2 className="font-serif text-3xl text-primary-dark">{pkg.title}</h2>

        <p className="mt-4 leading-relaxed text-slate-600">{pkg.description}</p>

        <div className="mt-auto pt-6">
          <ArrowLink href={`/packages/${slug}`}>Book Now</ArrowLink>
        </div>
      </div>
    </article>
  )
}
