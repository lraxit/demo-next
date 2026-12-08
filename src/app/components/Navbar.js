'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ArrowRightIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigationButtons = [
  { title: 'Home', href: '/' },
  { title: 'Our Fleet', href: '/fleet' },
  { title: 'Packages', href: '/packages'},
  { title: 'About', href: '/about' },
  { title: 'Book Now', href: '/book', primary: true },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const midpoint = Math.ceil(navigationButtons.length / 2)

  function renderButton({ href, title, primary }) {
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

    return (
      <Link
        key={href}
        href={href}
        onClick={() => setMenuOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={
          primary
            ? `flex items-center justify-center gap-4
               bg-[#092477] px-6 py-3 text-xs font-medium
               uppercase tracking-[0.15em] text-white
               transition-colors hover:bg-[#07132D]`
            : `group relative py-3 text-xs font-medium
               uppercase tracking-[0.15em] transition-colors
               ${active ? 'text-[#092477]' : 'text-[#171B24] hover:text-[#092477]'}`
        }
      >
        {title}

        {primary ? (
          <ArrowRightIcon className="size-4" />
        ) : (
          <span
            className={`absolute inset-x-0 bottom-1 h-px
                        origin-center bg-[#092477]
                        transition-transform duration-100
                        ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
          />
        )}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-100">
      {/* Top announcement bar */}
      <div
        className="bg-[#07132D] px-4 py-2 text-center
                      text-[10px] uppercase tracking-[0.25em]
                      text-slate-200"
      >
        Exceptional service • Every occasion
      </div>

      <nav aria-label="Main navigation" className="relative bg-[#F8F7F4]/95 shadow-md backdrop-blur-xl">
        <div
          className="mx-auto grid h-20 max-w-400
                        grid-cols-[1fr_auto_1fr]
                        items-center gap-6 px-6 lg:px-12"
        >
          {/* Left navigation */}
          <div
            className="hidden items-center justify-end
                          gap-8 lg:flex xl:gap-12 pr-12"
          >
            {navigationButtons.slice(0, midpoint).map(renderButton)}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="justify-self-start text-[#092477] lg:hidden"
          >
            {menuOpen ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}
          </button>

          {/* Center logo */}
          <div className="relative h-full w-40 lg:w-70">
            <Link
              href="/"
              aria-label="Elite Limousine home"
              onClick={() => setMenuOpen(false)}
              className="absolute left-1/2 top-0
                         -translate-x-1/2"
            >
              <img
                src="/images/logo.png"
                alt="Elite Limousine"
                className="h-28 w-auto max-w-none
                           drop-shadow-lg transition-transform
                           duration-100 hover:scale-105
                           lg:h-40
                           [clip-path:ellipse(52%_41%_at_50%_48%)]"
              />
            </Link>
          </div>

          {/* Right navigation */}
          <div
            className="hidden items-center justify-start
                          gap-8 lg:flex xl:gap-12 pl-12"
          >
            {navigationButtons.slice(midpoint).map(renderButton)}
          </div>

          {/* Mobile booking button */}
          <Link
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="justify-self-end bg-[#092477]
                       px-4 py-2 text-xs uppercase
                       tracking-widest text-white lg:hidden"
          >
            Book
          </Link>
        </div>

        {/* Silver and navy accent */}
        <div
          className="h-0.75 bg-linear-to-r
                        from-[#092477] via-[#B8C2D0]
                        to-[#092477]"
        />

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full
                       flex flex-col gap-3 border-b-2
                       border-[#092477] bg-[#F8F7F4]
                       px-8 pb-8 pt-14 shadow-xl lg:hidden"
          >
            {navigationButtons.map(renderButton)}
          </div>
        )}
      </nav>
    </header>
  )
}
