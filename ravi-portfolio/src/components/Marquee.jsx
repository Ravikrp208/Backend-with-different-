import { TECH_ROW_1, TECH_ROW_2 } from '../data/profile'

function MarqueePill({ label, variant = 'dark' }) {
  const styles =
    variant === 'coral'
      ? 'border-[#ff8b7b]/40 bg-[#2b1412]/70 text-[#ffcfc7] hover:border-[#ff6f5e]'
      : variant === 'forest'
        ? 'border-[#4ade94]/40 bg-[#0b2d1d]/65 text-[#bdf8da] hover:border-[#4ade94]'
        : 'border-[#1d3328] bg-[#08130e]/90 text-[#b5c9bd] hover:border-[#4ade94]/50 hover:text-white'

  const dot =
    variant === 'coral'
      ? 'bg-[#ff6f5e]'
      : variant === 'forest'
        ? 'bg-[#4ade94]'
        : 'bg-[#228B22]'

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}

export default function Marquee() {
  const row1 = [...TECH_ROW_1, ...TECH_ROW_1]
  const row2 = [...TECH_ROW_2, ...TECH_ROW_2]

  return (
    <section
      aria-label="Technology Stack Marquee"
      className="marquee-wrap relative z-10 overflow-hidden border-y border-[#1a3025] bg-[#050b08]/85 py-6 backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#050a08] to-transparent sm:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#050a08] to-transparent sm:w-40"
      />

      <div className="flex flex-col gap-3">
        <div className="animate-marquee-left flex w-max gap-3">
          {row1.map((item, idx) => (
            <MarqueePill
              key={`r1-${idx}`}
              label={item}
              variant={idx % 5 === 2 ? 'coral' : idx % 3 === 0 ? 'forest' : 'dark'}
            />
          ))}
        </div>

        <div className="animate-marquee-right flex w-max gap-3">
          {row2.map((item, idx) => (
            <MarqueePill
              key={`r2-${idx}`}
              label={item}
              variant={idx % 5 === 1 ? 'coral' : idx % 4 === 0 ? 'forest' : 'dark'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
