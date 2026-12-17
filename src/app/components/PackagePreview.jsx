import { packages } from '@/app/data/packages'
import { Section } from '@/app/components/Section'
import { PackageCard } from './PackageShared'
import ShowMore from '@/app/components/ShowMore'

export function PackagePreview() {
  return (
    <div className="bg-stone-50">
      <Section>
        <ShowMore
          limit={1}
          className="mt-8 flex flex-col gap-6"
        >
          {Object.entries(packages).map(([slug, pkg]) => (
            <PackageCard key={slug} slug={slug} pkg={pkg} />
          ))}
        </ShowMore>
      </Section>
    </div>
  )
}
