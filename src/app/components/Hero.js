import Image from 'next/image'
import Divider from './Divider'
import ArrowLink from './ArrowLink.jsx'
import { Section, SectionText } from '@/app/components/Section'

export default function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl border-4 border-primary bg-stone-50">
      {/* Image */}
      <Image
        src="/images/newhero.png"
        alt="Elite Limousine luxury transportation"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-stone-50 via-stone-50/60 to-transparent" />

      {/* Text */}
      <Section className="relative flex min-h-140 flex-col items-start justify-center lg:min-h-160">
        <h1 className="font-serif text-6xl text-primary-dark md:text-8xl lg:text-9xl">
          Make an
          <span className="block italic text-primary">
            entrance
          </span>
        </h1>

        <Divider w="15%" className="my-8" />

        <SectionText>
          <p className="mb-10 font-serif text-2xl italic text-slate-900 lg:text-4xl">
            with Elite's Luxury Transportation
          </p>
        </SectionText>

        <ArrowLink href="/fleet">
          Browse Fleet
        </ArrowLink>
      </Section>
    </div>
  )
}
