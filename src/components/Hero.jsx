import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { profile } from '../content.js'
import { scrollToId } from '../motion.js'
import { LETTERS, WIDTH } from '../portfolioLetters.js'

const srcs = (n) => ({ src: `${n}.webp`, srcSet: `${n}-800.webp 800w, ${n}.webp 1400w`, sizes: '(min-width: 1024px) 56vw, 100vw', width: 1400, height: 1330 })

/**
 * Khung ngắm: ảnh chân dung đen trắng, chỉ vùng trong khung ngắm mới có màu.
 * Khung đi theo chuột; khi không có chuột thì tự lướt giữa gương mặt và chiếc máy ảnh.
 */
function useViewfinder(hero, light) {
  useEffect(() => {
    const el = hero.current
    const box = el.querySelector('.hero-portrait')
    const vf = el.querySelector('.viewfinder')
    const img = el.querySelector('.reveal-img')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const FACE = [0.72, 0.36]
    const CAMERA = [0.45, 0.67]
    const pos = { x: FACE[0], y: FACE[1] }
    const goal = { x: FACE[0], y: FACE[1] }
    let size = { w: 0, h: 0 }
    let hovering = false
    let visible = true

    const draw = () => {
      const x = (pos.x - 0.18) * size.w
      const y = (pos.y - 0.17) * size.h
      vf.style.transform = `translate(${x}px, ${y}px)`
      img.style.transform = `translate(${-x}px, ${-y}px)`
    }
    const measure = () => { size = { w: box.offsetWidth, h: box.offsetHeight }; draw() }
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)

    const lx = gsap.quickTo(light.current, 'x', { duration: 0.9, ease: 'power3' })
    const ly = gsap.quickTo(light.current, 'y', { duration: 0.9, ease: 'power3' })
    const inner = el.querySelector('.hero-portrait-shift')
    const px = gsap.quickTo(inner, 'x', { duration: 1.2, ease: 'power3' })
    const word = gsap.quickTo(el.querySelector('.hero-word-shift'), 'x', { duration: 1.4, ease: 'power3' })

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const h = el.getBoundingClientRect()
      const b = box.getBoundingClientRect()
      hovering = true
      goal.x = gsap.utils.clamp(0.16, 0.84, (e.clientX - b.left) / b.width)
      goal.y = gsap.utils.clamp(0.15, 0.8, (e.clientY - b.top) / b.height)
      if (calm) return
      lx(e.clientX - h.left)
      ly(e.clientY - h.top)
      gsap.to(light.current, { opacity: 1, duration: 0.6, overwrite: 'auto' })
      const off = (e.clientX - h.left) / h.width - 0.5
      px(off * -18)
      word(off * 22)
    }
    const leave = () => {
      hovering = false
      goal.x = FACE[0]
      goal.y = FACE[1]
      if (!calm) gsap.to(light.current, { opacity: 0, duration: 0.6, overwrite: 'auto' })
    }
    const tick = (time) => {
      if (!visible) return
      if (!hovering && !calm) {
        const p = 0.5 - 0.5 * Math.cos(Math.max(0, time - 3) * 0.55)
        goal.x = FACE[0] + (CAMERA[0] - FACE[0]) * p
        goal.y = FACE[1] + (CAMERA[1] - FACE[1]) * p
      }
      pos.x += (goal.x - pos.x) * 0.09
      pos.y += (goal.y - pos.y) * 0.09
      draw()
    }
    measure()
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    gsap.ticker.add(tick)
    return () => {
      ro.disconnect(); io.disconnect(); gsap.ticker.remove(tick)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [hero, light])
}

export default function Hero() {
  const hero = useRef(null)
  const light = useRef(null)
  useViewfinder(hero, light)
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id) }
  const { portrait } = profile

  return (
    <section id="home" data-nav="home" ref={hero} className="hero intro-hide">
      <div className="hero-word-box" aria-hidden="true">
        <div className="hero-word-shift wrap">
          <svg className="hero-word" viewBox={`0 0 ${WIDTH} 1000`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="word" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
                <stop offset="0" stopColor="#e01828" />
                <stop offset=".45" stopColor="#b80f1e" />
                <stop offset="1" stopColor="#3a050b" />
              </linearGradient>
            </defs>
            {LETTERS.map((d, i) => <path key={i} d={d} fill="url(#word)" />)}
          </svg>
        </div>
      </div>
      <div ref={light} className="hero-light" aria-hidden="true" />

      <div className="hero-portrait">
        <div className="hero-portrait-move absolute inset-0">
          <div className="hero-portrait-shift absolute inset-0">
            <div className="hero-portrait-inner">
              <img {...srcs(portrait.gray)} alt={portrait.alt} fetchPriority="high" draggable="false" />
              <div className="viewfinder" aria-hidden="true">
                <div className="reveal-img"><img {...srcs(portrait.color)} alt="" draggable="false" /></div>
                <span className="corners" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-copy">
        <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:max-w-[26rem]">
            <h1 className="hero-name vn-display">
              <span className="inline-block">{profile.name[0]}</span>{' '}
              <span className="inline-block">{profile.name[1]}</span>{' '}
              <span className="l3">{profile.name[2]}</span>
            </h1>
            <p data-intro className="mt-1 text-base font-bold text-[#ff3b49] uppercase sm:text-lg">{profile.role}</p>
            <p data-intro className="mt-2 max-w-[21rem] text-[#cfcfcf]">{profile.tagline}</p>
            <div data-intro className="mt-5 flex flex-wrap gap-3">
              <a href="#projects" onClick={go('projects')} className="btn btn-red">Explore my work <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="#about" onClick={go('about')} className="btn bg-ink/60">About me <ArrowDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <dl className="grid gap-x-8 border-t border-line sm:grid-cols-3 lg:w-52 lg:grid-cols-1 lg:border-0">
            {profile.facts.map((f) => (
              <div key={f.label} data-intro className="border-b border-line py-3 sm:border-0 lg:border-t lg:border-white/20 lg:py-3.5">
                <dt className="text-sm font-bold text-[#ff3b49] uppercase">
                  {f.number && <span className="mr-2 align-[-.12em] font-display text-3xl font-normal">{String(f.number).padStart(2, '0')}</span>}
                  {f.label}
                </dt>
                <dd className="text-sm leading-normal text-[#dcdcdc]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
