export function Section({ children, className = '', columns = false }) {
  return (
    <section
      className={`mx-auto max-w-7xl px-12 py-16
        ${columns ? 'grid grid-cols-2 gap-16' : ''}
        ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionHeading({ title="unnamed", subtitle="unnamed", dark = false }) {
  return (
    <h2 className="font-serif text-5xl leading-tight">
      {title}
      <span className={`block italic ${dark ? 'text-white' : 'text-primary'}`}>{subtitle}</span>
    </h2>
  )
}

export function SectionLabel({ children, dark = false }) {
  return (
    <p
      className={`mb-4 text-xs uppercase tracking-widest
        ${dark ? 'text-slate-300' : 'text-primary'}`}
    >
      {children}
    </p>
  )
}

export function SectionText({ children, dark = false }) {
  return <div className={`space-y-6 leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{children}</div>
}
