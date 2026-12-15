import ArrowLink from '../components/ArrowLink'

import { Section, SectionLabel, SectionHeading, SectionText } from '@/app/components/Section'

const serviceAreas = [
  'Chico',
  'Redding',
  'Yuba City',
  'Marysville',
  'Paradise',
  'Oroville',
  'Magalia',
  'Gridley',
  'Willows',
  'Orland',
  'Corning',
  'Red Bluff',
  'Forest Ranch',
  'Durham',
  'Anderson',
  'Cottonwood',
  'Shasta',
  'Weed',
  'Yreka',
  'Colusa',
  'Woodland',
  'Davis',
  'Ukiah',
  'Willits',
  'Fort Bragg',
  'Clearlake',
  'Susanville',
  'Chester',
  'Quincy',
  'Eureka',
  'Arcata',
  'Grass Valley',
  'Alturas',
  'Williams',
  'Roseville',
  'Auburn',
  'Lincoln',
  'Olivehurst',
  'Wheatland',
  'McKinleyville',
]




export default function About() {
  return (
    <main className="bg-stone-50 pb-40 text-primary-dark">
      {/* Introduction */}
      <Section className="pt-24">
        <div className="mb-10 border-b border-slate-300 pb-4 text-center">
          <p className="text-xs tracking-wide text-slate-500">Website developed & maintained by Connor Dennhardt</p>
        </div>

        <SectionLabel>About Elite Limousine</SectionLabel>

        <div className="grid grid-cols-2 items-end gap-16">
          <h1 className="font-serif text-7xl leading-none tracking-tighter">
            Every occasion.
            <span className="block italic text-primary">Made exceptional.</span>
          </h1>

          <p className="text-lg leading-8 text-slate-600">
            Professional drivers, a diverse fleet, and personal attention from pickup to arrival. We work to make your
            next occasion your best occasion.
          </p>
        </div>
      </Section>

      {/* Elite Experience */}
      <Section columns className="border-t border-slate-300">
        <div>
          <SectionLabel>The Elite Experience</SectionLabel>

          <SectionHeading title="Service that goes" subtitle="the extra mile." />

          <ArrowLink href="/fleet" className="mt-8 w-fit">
            Browse All Vehicles
          </ArrowLink>
        </div>

        <SectionText>
          <p>
            Our professional, courteous, and well-trained staff and drivers are dedicated to meeting and exceeding your
            expectations. Whatever the occasion, we want you to feel taken care of throughout your experience.
          </p>

          <p>
            We offer VIP service to every client, with a wide selection of vehicles and a focus on comfort, customer
            service, and satisfaction.
          </p>

          <p>
            From a special evening out to a group celebration, our Standard, Elegant, and Celebration packages offer
            options for a range of occasions and budgets.
          </p>
        </SectionText>
      </Section>

      {/* Airport Transportation */}
      <div className="bg-primary-dark text-white">
        <Section columns>
          <div>
            <SectionLabel dark>Airports & Cruise Transfers</SectionLabel>

            <SectionHeading title="Your trip starts" subtitle="at your door." dark />
          </div>

          <SectionText dark>
            <p>
              We provide 24-hour airport transportation with sedans, SUVs, limousines, vans, and buses. Our service
              includes major airports throughout Northern California and nearby regions, including Sacramento, San
              Francisco, Oakland, San Jose, and Reno.
            </p>

            <p>
              Departing on a cruise? We also offer 24-hour transportation to ports in the San Francisco and Oakland Bay
              Area. Let us handle the driving.
            </p>
          </SectionText>
        </Section>
      </div>

      {/* Service Areas */}
      <Section>
        <div className="grid grid-cols-2 items-end gap-16">
          <div>
            <SectionLabel>Our Service Area</SectionLabel>

            <SectionHeading title="Across Northern California." subtitle="Wherever you’re headed." />
          </div>

          <SectionText>
            <p>
              From Sacramento to the Oregon border, and from Reno and Tahoe to the Pacific Coast, we serve communities
              throughout the region.
            </p>
          </SectionText>
        </div>

        <ul className="mt-10 grid grid-cols-5 gap-x-6 gap-y-4 border-t border-slate-300 pt-8 text-sm text-slate-600">
          {serviceAreas.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </Section>

      {/* Booking */}
      <section className="mx-auto max-w-7xl px-12">
        <div className="flex items-center justify-between gap-12 border-t border-slate-300 pt-12">
          <div>
            <h2 className="font-serif text-4xl">Treat your sweet with Elite.</h2>

            <p className="mt-3 text-slate-600">
              Plan your next occasion with us. Call{' '}
              <a href="tel:5308935466" className="font-medium text-primary hover:underline">
                530-893-LIMO (5466)
              </a>
              .
            </p>
          </div>

          <ArrowLink href="/book" className="shrink-0">
            Book Your Ride
          </ArrowLink>
        </div>
      </section>
    </main>
  )
}
