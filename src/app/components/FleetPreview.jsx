import { cars } from '@/app/data/vehicles.js'
import {
  Section,
  SectionHeading,
  SectionLabel,
  SectionText,
} from '@/app/components/Section'
import VehicleCard from './VehicleCard'
import Divider from './Divider'
import ArrowLink from './ArrowLink'

const featuredVehicles = [
  'chrysler-limousine',
  'hummer-limousine',
  'escalade-limousine',
]

export default function FleetPreview() {
  return (
    <div className="bg-stone-50">
      <Section>
        <div className="mb-10">
          <SectionLabel>The Elite Fleet</SectionLabel>

          <SectionHeading title="Arrive in" subtitle="style." />

          <SectionText>
            <p className="mt-5 max-w-xl font-serif text-lg italic">
              Discover the perfect vehicle for your next occasion.
            </p>
          </SectionText>

          <Divider className="my-8" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredVehicles.map((slug) => (
            <VehicleCard key={slug} slug={slug} car={cars[slug]} />
          ))}
        </div>

        <ArrowLink className="mt-8" href="/fleet">
          Browse All Vehicles
        </ArrowLink>
      </Section>
    </div>
  )
}
