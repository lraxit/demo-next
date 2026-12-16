import ArrowLink from '../components/ArrowLink'
import { packages } from '@/app/data/packages'
import { Section, SectionLabel, SectionHeading, SectionText } from '../components/Section'

import {PackageCard, PackageHeader, PackageQuestion} from '../components/PackageShared.jsx'

export default function Packages() {
  return (
    <main>
      <PackageHeader />
      <PackageQuestion />
      <div className="border-y border-divider bg-stone-50">
        <Section>
          <div className="flex flex-col gap-8">
            {Object.entries(packages).map(([slug, pkg]) => (
              <PackageCard key={slug} slug={slug} pkg={pkg} />
            ))}
          </div>
        </Section>
      </div>
    </main>
  )
}
