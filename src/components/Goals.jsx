import { goals } from '../content.js'

export default function Goals() {
  return (
    <section id="goals" data-nav="goals" className="border-t border-line py-24 lg:py-40">
      <div className="wrap">
        <h2 className="headline lg:text-right" data-reveal>Dream big<span className="text-red">.</span><br />Build smart<span className="text-red">.</span></h2>
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
          {goals.map((g, i) => (
            <div key={g.title} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
              <div className={`flex items-end gap-6 lg:col-span-4 lg:block ${i ? 'lg:order-2 lg:text-right' : ''}`} data-reveal>
                <p data-count={g.items.length} aria-hidden="true" className={`font-display text-[7rem] leading-none lg:text-[15rem] ${i ? 'text-red' : 'outline-num'}`}>
                  {String(g.items.length).padStart(2, '0')}
                </p>
                <div className="pb-2 lg:mt-6">
                  <h3 className="font-display text-3xl leading-tight uppercase lg:text-4xl">{g.title}</h3>
                  <p className="text-mute">{g.subtitle}</p>
                </div>
              </div>
              <ul data-stagger className="lg:col-span-8">
                {g.items.map((t) => (
                  <li key={t} className="goal-row border-b border-line py-5 text-xl leading-snug font-semibold first:border-t lg:py-7 lg:text-[1.75rem]">
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
