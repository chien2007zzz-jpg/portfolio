import { useEffect, useState } from 'react'
import { nav } from '../content.js'
import { pauseScroll, resumeScroll, scrollToId } from '../motion.js'

export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.nav || e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('[data-nav]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    pauseScroll()
    const outside = [document.getElementById('main'), document.getElementById('contact')]
    outside.forEach((el) => (el.inert = true))
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = matchMedia('(min-width: 768px)')
    const onWide = () => wide.matches && setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      resumeScroll()
      outside.forEach((el) => (el.inert = false))
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative z-10 border-b border-white/10 bg-ink/90 backdrop-blur-sm">
        <div className="wrap flex h-16 items-center justify-between">
          <a href="#home" onClick={(e) => go(e, 'home')} className="vn-display flex min-h-11 items-center text-2xl">
            Chiến<span className="text-red">.</span>
          </a>
          <nav aria-label="Điều hướng chính" className="hidden gap-9 md:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="nav-link" aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <button type="button" className="relative -mr-3 size-11 md:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Đóng menu' : 'Mở menu'} onClick={() => setOpen(!open)}>
            <span className="bar" style={{ top: 17, transform: open ? 'translateY(4px) rotate(45deg)' : 'none' }} />
            <span className="bar" style={{ top: 25, transform: open ? 'translateY(-4px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
        <div className="progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-red" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      </div>
      <nav id="menu" aria-label="Menu di động" className={`menu fixed inset-0 flex h-dvh flex-col justify-center gap-1 bg-ink px-6 pt-16 md:hidden ${open ? 'open' : ''}`}>
        {nav.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} style={{ '--i': i }} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'true' : undefined} className="font-display text-6xl leading-tight uppercase aria-[current]:text-red">
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
