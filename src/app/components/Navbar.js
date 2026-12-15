'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import ArrowLink from './ArrowLink'

const navigationButtons = [
  { title: 'Home', href: '/' },
  { title: 'Our Fleet', href: '/fleet' },
  { title: 'Packages', href: '/packages' },
  { title: 'About', href: '/about' },
]

export default function Navbar() {
  const pathname = usePathname()

  function renderButton({ title, href }) {
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`group relative py-3 text-xs font-medium uppercase tracking-widest
          ${active ? 'text-primary' : 'text-slate-900 hover:text-primary'}`}
      >
        {title}

        <span
          className={`absolute inset-x-0 bottom-1 h-px bg-primary transition-transform duration-100
            ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
        />
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center bg-primary-dark px-6 py-2">
        <div />

        <p className="text-center text-xs uppercase tracking-widest text-slate-200">
          Exceptional service • Every occasion
        </p>

        <Link href="/privacy" className="justify-self-end text-xs text-slate-300 hover:underline">
          Privacy Policy
        </Link>
      </div>

      <nav aria-label="Main navigation" className="bg-stone-50/95 shadow-md backdrop-blur-xl">
        <div className="mx-auto grid h-20 max-w-screen-2xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-12">
          <div className="flex items-center justify-end gap-12 pr-12">
            {navigationButtons.slice(0, 3).map(renderButton)}
          </div>

          <div className="relative h-full w-72">
            <Link href="/" aria-label="Elite Limousine home" className="absolute left-1/2 top-0 -translate-x-1/2">
              <img
                src="/images/logo.png"
                alt="Elite Limousine"
                className="h-40 w-auto max-w-none drop-shadow-lg transition-transform duration-100 hover:scale-105 [clip-path:ellipse(52%_41%_at_50%_48%)]"
              />
            </Link>
          </div>

          <div className="flex items-center gap-12 pl-12">
            {navigationButtons.slice(3).map(renderButton)}

            <ArrowLink href="/book" className="px-6 py-3 text-xs">
              Book Now
            </ArrowLink>
          </div>
        </div>

        <div className="h-1 bg-linear-to-r from-primary via-slate-300 to-primary" />
      </nav>
    </header>
  )
}
