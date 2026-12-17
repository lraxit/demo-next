import ShowMore from './ShowMore'
const sectionLimit = { base: 2, md: 4, lg: 6 }
const textLimit = { base: 1, md: 2, lg: 3 }

function getColor(dark, type = 'text') {
  const colors = {
    heading: dark ? 'text-white' : 'text-primary-dark',
    accent: dark ? 'text-slate-300' : 'text-primary',
    text: dark ? 'text-slate-300' : 'text-slate-600',
  }

  return colors[type]
}

export function Section({ children, className = '', columns = false }) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-16 ${className}`}>
        {children}
    </section>
  )
}

export function SectionHeading({ title = '', subtitle = '', dark = false }) {
  return (
    <h2
      className={`font-serif text-3xl leading-tight md:text-5xl text-center md:text-left ${getColor(dark, 'heading')}`}
    >
      {title}
      <span className={`block italic ${getColor(dark, 'accent')}`}>{subtitle}</span>
    </h2>
  )
}

export function SectionLabel({ children, dark = false }) {
  return (
    <p className={`mb-4 text-xs uppercase tracking-widest text-center md:text-left ${getColor(dark, 'accent')}`}>
      {children}
    </p>
  )
}

export function SectionText({ children, dark = false }) {
  return (
    <ShowMore
      limit={textLimit}
      className={`mt-5 font-serif text-lg italic text-center md:text-left space-y-6 leading-8 ${getColor(dark)}`}
    >
      {children}
    </ShowMore>
  )
}

export function SectionTitle({ children, title, subtitle, dark = false, className = '' }) {
  return (
    <div className={className}>
      <h2
        className={`font-serif text-4xl leading-tight text-center md:text-left md:text-7xl ${getColor(dark, 'heading')}`}
      >
        {title}
        <span className={`block italic ${getColor(dark, 'accent')}`}>{subtitle}</span>
      </h2>

      <p className={`py-5 text-lg leading-8 ${getColor(dark)}`}>{children}</p>
    </div>
  )
}
