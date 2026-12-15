import { notFound } from 'next/navigation'
import { UsersIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { cars } from '../../data/vehicles.js'
import ArrowLink from '@/app/components/ArrowLink.jsx'
import Divider from '@/app/components/Divider.jsx'
import Carousel from '@/app/components/Carousel.jsx'
import {
  Section,
  SectionLabel,
  SectionText,
} from '@/app/components/Section'

export default async function VehiclePage({ params }) {
  const { slug } = await params

  if (!Object.hasOwn(cars, slug)) {
    notFound()
  }

  const car = cars[slug]

  return (
    <main>
      <Section>
        <h1 className="font-serif text-4xl text-primary-dark lg:text-6xl">
          {car.model}
        </h1>

        <SectionText>
          <p className="mt-4 font-serif text-lg italic">
            {car.description}
          </p>
        </SectionText>

        <div className="mt-8 grid grid-cols-2 items-start gap-6">
          <div className="min-w-0">
            <Carousel
              images={[car.thumbnailImage, ...(car.images ?? [])]}
              alt={car.model}
            />
          </div>

          <div className="border border-slate-300 bg-white p-8">
            <SectionLabel>Your ride</SectionLabel>

            <Divider className="my-5" />

            <h2 className="font-serif text-3xl italic text-primary-dark">
              Room for your occasion.
            </h2>

            <p className="mt-6 flex items-center gap-3 text-primary-dark">
              <UsersIcon className="size-6 shrink-0" />
              Recommended for {car.passengers} guests
            </p>

            <SectionText>
              <p className="mt-6">
                Choose your occasion and send us your trip details to
                request a quote.
              </p>
            </SectionText>

            <ArrowLink
              href={`/book?vehicle=${slug}`}
              className="mt-8 w-full"
            >
              Book this vehicle
            </ArrowLink>

            <p className="mt-4 text-center text-sm text-primary-dark">
              Have a question?{' '}
              <Link
                href="/about#contact"
                className="underline hover:text-primary"
              >
                Contact Us
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </main>
  )
}
