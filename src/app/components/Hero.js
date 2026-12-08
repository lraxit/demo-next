import Image from 'next/image'

import Divider from './Divider'
import ArrowLink from './ArrowLink.jsx'

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border-4 border-[#092477] bg-[#F8F7F4]">
      {/* image */}
      <Image
        src="/images/newhero.png"
        alt="Elite Limousine luxury transportation"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Gradient*/}
      <div className="absolute inset-0 bg-linear-to-r from-[#F8F7F4] via-[#F8F7F4]/60 to-transparent" />

      {/* Text */}
      <div className="relative flex min-h-[550px] flex-col items-start justify-center px-6 py-20 lg:min-h-[650px] lg:px-16">
        <h1 className="font-serif text-6xl text-[#07132D] md:text-8xl lg:text-9xl">
          Make an
          <span className="block italic text-[#092477]">entrance</span>
        </h1>

        <Divider w="15%" className="my-8" />

        <p className="font-serif text-2xl italic text-[#171B24] lg:text-3xl mb-10">only Elite can make.</p>

        <ArrowLink href="/fleet">Browse Fleet</ArrowLink>
      </div>
    </section>
  )
}
