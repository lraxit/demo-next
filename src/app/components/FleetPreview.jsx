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
import ShowMore from './ShowMore'

export default function FleetPreview() {
  return (
    <div className="bg-stone-50">
      <Section>
        <div className="mb-10">
          <SectionLabel>The Elite Fleet</SectionLabel>

          <SectionHeading title="Arrive in" subtitle="style." />

          <SectionText>
            Discover the perfect vehicle for your next occasion.
          </SectionText>

          <Divider className="my-8" />
        </div>

        <div className="hidden sm:block">
          <ShowMore
            limit={1}
            className="flex flex-col gap-4"
          >
            {Object.entries(cars).map(([slug, car]) => (
              <VehicleCard key={slug} slug={slug} car={car} />
            ))}
          </ShowMore>
        </div>

        <div className="mt-8 flex justify-center md:justify-start">
          <ArrowLink href="/fleet">Browse All Vehicles</ArrowLink>
        </div>
      </Section>
    </div>
  )
}
