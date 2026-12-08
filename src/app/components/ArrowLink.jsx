import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default function ArrowLink({ href = '/', children, className = '' }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-between gap-6 bg-[#092477] px-5 py-4 text-sm uppercase tracking-widest text-white transition-colors hover:bg-[#07132D] ${className}`}
    >
      {children}
      <ArrowRightIcon className="size-5 shrink-0" aria-hidden="true" />
    </Link>
  )
}
