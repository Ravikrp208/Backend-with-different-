import { TECH_ROW_1, TECH_ROW_2 } from '../data/profile'

function MarqueePill({ label, variant = 'dark' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
        variant === 'forest'
          ? 'border-[#228B22]/45 bg-[#103218]/45 text-[#b2f2c4] hover:border-[#4bc467]'
          : 'border-[#2b352f] bg-[#181d1a]/90 text-[#b7c7bb] hover:border-[#228B22]/60 hover:text-[#eef3ef]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          variant === 'forest' ? 'bg-[#4bc467]' : 'bg-[#228B22]'
        }`}
      />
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
      className="marquee-wrap relative z-10 overflow-hidden border-y border-[#232c26] bg-[#0f1311]/75 py-6 backdrop-blur-sm"
    >
      {/* Left / Right Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#121514] to-transparent sm:w-36"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#121514] to-transparent sm:w-36"
      />

      <div className="flex flex-col gap-3">
        <div className="animate-marquee-left flex w-max gap-3">
          {row1.map((item, idx) => (
            <MarqueePill key={`r1-${idx}`} label={item} variant={idx % 3 === 0 ? 'forest' : 'dark'} />
          ))}
        </div>

        <div className="animate-marquee-right flex w-max gap-3">
          {row2.map((item, idx) => (
            <MarqueePill key={`r2-${idx}`} label={item} variant={idx % 4 === 0 ? 'forest' : 'dark'} />
          ))}
        </div>
      </div>
    </section>
  )
}
