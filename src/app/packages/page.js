import ArrowLink from '../components/ArrowLink'
import { packages } from '@/app/data/packages.js'

export default function Packages() {
  return (
    <div className="flex flex-col gap-6 p-12">
      {Object.entries(packages).map(([slug, item]) => (
        <ArrowLink key={slug} href={`/packages/${slug}`} className="py-4">
          {item.title}
        </ArrowLink>
      ))}
    </div>
  )
}
