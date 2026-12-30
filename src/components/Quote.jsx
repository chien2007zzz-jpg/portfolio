import { quote } from '../content.js'

export default function Quote() {
  return (
    <section data-nav="projects" aria-label="Dấu ấn cá nhân" className="relative overflow-clip bg-[linear-gradient(155deg,#a50d1b_0%,#8f0a17_45%,#1c0306_100%)] py-28 lg:py-44">
      <span data-parallax="12" aria-hidden="true" className="absolute -top-[4vw] right-[3vw] font-display text-[46vw] leading-none text-black/20 select-none lg:text-[34vw]">”</span>
      <figure className="wrap relative">
        <blockquote className="quote-text max-w-[72rem] text-[clamp(1.75rem,4.3vw,4.1rem)] leading-[1.3] font-extrabold tracking-[-0.02em]">
          “{quote.text}”
        </blockquote>
        <figcaption data-reveal className="vn-display mt-10 text-2xl lg:mt-14 lg:text-3xl">— {quote.author}</figcaption>
      </figure>
    </section>
  )
}
