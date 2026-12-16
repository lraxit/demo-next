'use client'

import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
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
  const [open, setOpen] = useState(false)

  function renderButton({ title, href }) {
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={`group relative py-3.5 xl:py-3 text-xs font-medium uppercase tracking-widest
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
      <div className="grid items-center bg-primary-dark px-2 py-2 xl:grid-cols-[1fr_auto_1fr] xl:px-6">
        <div className="hidden xl:block" />
        <p className="text-center text-[10px] uppercase tracking-widest text-slate-200 sm:text-xs">
          Exceptional service • Every occasion
        </p>
        <Link
          href="/privacy"
          className="hidden justify-self-end text-xs text-slate-300 hover:underline xl:block"
        >
          Privacy Policy
        </Link>
      </div>

      <nav
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
        className="bg-stone-50/95 shadow-md backdrop-blur-xl"
      >
        <div className="mx-auto grid h-16 max-w-screen-2xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6 xl:h-20 xl:gap-6 xl:px-12">
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center text-primary-dark xl:hidden"
          >
            {open ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}
          </button>

          <div className="hidden items-center justify-end gap-12 pr-12 xl:flex">
            {navigationButtons.slice(0, 3).map(renderButton)}
          </div>

          <div className="relative h-full w-[38vw] max-w-52 xl:w-72 xl:max-w-none">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-label="Elite Limousine home"
              className="absolute inset-x-0 top-0 flex justify-center"
            >
              <img
                src="/images/logo.png"
                alt="Elite Limousine"
                className="h-20 w-full object-contain drop-shadow-lg transition-transform duration-100 hover:scale-105 sm:h-24 xl:h-40 xl:w-auto xl:max-w-none xl:shrink-0 [clip-path:ellipse(52%_41%_at_50%_48%)]"
              />
            </Link>
          </div>

          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className=" flex min-h-11 items-center justify-self-end whitespace-nowrap bg-primary px-2 text-[11px] font-medium uppercase tracking-wide text-white sm:px-4 sm:text-xs xl:hidden"
          >
            Book Now
          </Link>

          <div className="hidden items-center gap-12 pl-12 xl:flex">
            {navigationButtons.slice(3).map(renderButton)}
            <ArrowLink href="/book" className="px-6 py-3 text-xs">
              Book Now
            </ArrowLink>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`${open ? 'flex' : 'hidden'} max-h-[60dvh] flex-col items-center overflow-y-auto pb-3 pt-8 xl:hidden`}
        >
          {navigationButtons.map(renderButton)}
          {renderButton({ title: 'Privacy Policy', href: '/privacy' })}
        </div>

        <div className="h-1 bg-linear-to-r from-primary via-slate-300 to-primary" />
      </nav>
    </header>
  )
}
