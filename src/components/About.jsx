import { Gamepad2, Plane } from 'lucide-react'
import { about } from '../content.js'

const icons = { game: Gamepad2, travel: Plane }

export default function About() {
  return (
    <section id="about" data-nav="about" className="border-t border-line py-24 lg:py-40">
      <div className="wrap">
        <h2 className="headline" data-reveal>Behind<br />the name<span className="text-red">.</span></h2>

        <div className="mt-14 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-extrabold" data-reveal>About me</h3>
            <div className="mt-6 max-w-[42rem] space-y-5 text-[1.0625rem] text-[#d0d0d0] lg:text-lg">
              {about.bio.map((t, i) => (
                <p key={i} data-reveal className={i ? 'text-mute' : ''}>{t}</p>
              ))}
            </div>
            <ul data-stagger className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
              {about.mindset.map((m) => (
                <li key={m} className="border border-blood bg-blood/20 px-4 py-2 font-bold">{m}</li>
              ))}
            </ul>
            <div className="mt-12 grid gap-6 sm:grid-cols-5">
              <div className="relative min-h-64 overflow-hidden sm:col-span-3" data-reveal>
                <img src="images/may-anh.webp" alt="Đôi tay Dương Văn Chiến cầm chiếc máy ảnh nhỏ" width="1000" height="750" loading="lazy" data-parallax="6" className="absolute inset-x-0 -top-[10%] h-[120%] w-full max-w-none object-cover contrast-110 brightness-90" />
              </div>
              <div data-stagger className="flex flex-col justify-between gap-6 sm:col-span-2">
                {about.hobbies.map((h) => {
                  const Icon = icons[h.icon]
                  return (
                    <div key={h.title} className="flex-1 border-t border-line pt-4">
                      <Icon size={30} strokeWidth={1.6} className="text-red" aria-hidden="true" />
                      <p className="mt-3 font-display text-2xl uppercase">{h.title}</p>
                      <p className="mt-1 text-mute">{h.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h3 className="text-2xl font-extrabold" data-reveal>Portfolio purpose</h3>
              <ol data-stagger className="mt-6 space-y-4">
                {about.purpose.map((p, i) => (
                  <li key={p}>
                    <div className="tile flex gap-6 p-6 lg:p-8">
                      <span className="corners" />
                      <span className="w-9 shrink-0 font-display text-5xl leading-none text-red" aria-hidden="true">{i + 1}</span>
                      <p className="text-lg leading-relaxed">{p}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
