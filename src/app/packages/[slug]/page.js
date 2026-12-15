import { notFound } from 'next/navigation'
import { packages } from '../../data/packages'
import ArrowLink from '../../components/ArrowLink'


export function generateStaticParams() {
  return Object.keys(packages).map((slug) => ({ slug }))
}

export default async function PackagePage({ params }) {
  const { slug } = await params
  const selectedPackage = packages[slug]

  if (!Object.hasOwn(packages, slug)) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-12 pb-40 pt-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-primary">Our Packages</p>

        <h1 className="max-w-4xl font-serif text-7xl leading-tight text-primary-dark">{selectedPackage.title}</h1>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">{selectedPackage.description}</p>

        <ArrowLink href={`/book?package=${slug}`} className="mt-10 w-fit py-4">
          Book Your Ride
        </ArrowLink>
      </div>
    </main>
  )
}
