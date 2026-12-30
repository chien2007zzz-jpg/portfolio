import { BrainCircuit, FolderTree, ShieldCheck, UsersRound } from 'lucide-react'
import { skills } from '../content.js'

const icons = { data: FolderTree, evaluate: ShieldCheck, ai: BrainCircuit, team: UsersRound }

export default function Skills() {
  return (
    <section id="skills" data-nav="projects" className="border-t border-line py-24 lg:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="headline lg:sticky lg:top-32 lg:text-[clamp(4rem,7vw,7rem)]" data-reveal>What<br />I have<br />learned<span className="text-red">.</span></h2>
        </div>
        <ol className="timeline relative lg:col-span-7">
          <span className="absolute top-7 bottom-10 left-7 w-px bg-line" aria-hidden="true" />
          <span className="timeline-line absolute top-7 bottom-10 left-7 w-px origin-top bg-red" aria-hidden="true" />
          {skills.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.title} data-reveal className="relative flex gap-6 pb-16 last:bg-ink last:pb-0 lg:gap-10 lg:pb-24">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border border-red bg-ink"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
                <div className="pt-1">
                  <h3 className="font-display text-3xl leading-tight uppercase lg:text-5xl"><span className="mr-3 text-red">0{i + 1}</span>{s.title}</h3>
                  <p className="mt-3 max-w-[36rem] text-lg text-[#c4c4c4]">{s.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
