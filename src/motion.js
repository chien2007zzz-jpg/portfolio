import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, SplitText)

let lenis = null

/** Cuộn đến một phần của trang; dùng Lenis nếu đang bật, không thì cuộn thường. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(id === 'home' ? 0 : el, { duration: 1.1, lock: true })
  else el.scrollIntoView()
}
export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

/** Toàn bộ hiệu ứng của trang. Nội dung chỉ bị ẩn bởi JavaScript, không bởi CSS. */
export function setupMotion(root) {
  const $ = (s) => gsap.utils.toArray(s, root)
  const showIntro = () => document.documentElement.classList.remove('intro')
  const mm = gsap.matchMedia()

  // Thanh tiến độ cuộn: phản hồi trực tiếp nên giữ cả khi giảm chuyển động
  gsap.fromTo('.progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

  mm.add('(prefers-reduced-motion: reduce)', showIntro)

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    lenis = new Lenis({ autoRaf: true })
    lenis.on('scroll', ScrollTrigger.update)

    // A. Mở đầu
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.hero-word', { scale: 1.14, transformOrigin: '50% 60%', duration: 1.7 }, 0)
      .from('.hero-word path', { opacity: 0, duration: 1.1, ease: 'power2.out', stagger: { each: 0.07, from: 'center' } }, 0)
      .from('.hero-portrait-inner', { opacity: 0, scale: 0.94, transformOrigin: '50% 100%', duration: 1.4 }, 0.45)
      .from('.hero-name span', { opacity: 0, y: 60, duration: 1, stagger: 0.13 }, 0.75)
      .from('[data-intro]', { opacity: 0, y: 22, duration: 0.8, stagger: 0.07 }, 1.15)
      .from('.viewfinder', { opacity: 0, duration: 0.6 }, 1.5)
    showIntro()

    // C. Parallax: chữ nền chậm hơn, ảnh chân dung ở giữa, phần chữ đi nhanh nhất
    const heroScrub = { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-word-box', { yPercent: 38, ease: 'none', scrollTrigger: heroScrub })
    gsap.to('.hero-portrait-move', { yPercent: 14, ease: 'none', scrollTrigger: heroScrub })
    $('[data-parallax]').forEach((el) =>
      gsap.fromTo(el, { yPercent: -Number(el.dataset.parallax) }, {
        yPercent: Number(el.dataset.parallax), ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      }))

    // B. Hiện dần khi cuộn
    $('[data-reveal]').forEach((el) =>
      gsap.from(el, { opacity: 0, y: 32, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }))
    $('[data-stagger]').forEach((box) => {
      gsap.set(box.children, { opacity: 0, y: 40 })
      ScrollTrigger.batch(box.children, {
        start: 'top 90%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }),
      })
    })
    $('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count)
      const n = { v: 0 }
      gsap.to(n, {
        v: end, duration: 1.1, ease: 'power2.out',
        onUpdate: () => { el.textContent = String(Math.round(n.v)).padStart(2, '0') },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })
    gsap.fromTo('.timeline-line', { scaleY: 0 }, {
      scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 65%', scrub: true },
    })

    // Câu trích dẫn hiện từng dòng
    const split = SplitText.create('.quote-text', {
      type: 'lines', linesClass: 'split-line', aria: 'none', autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, {
        opacity: 0, y: 44, duration: 1, ease: 'power3.out', stagger: 0.14,
        scrollTrigger: { trigger: '.quote-text', start: 'top 78%', once: true },
      }),
    })

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => { split.revert(); lenis.destroy(); lenis = null; window.removeEventListener('load', refresh) }
  })
  return () => mm.revert()
}
