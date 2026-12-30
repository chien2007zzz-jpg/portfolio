import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Khung ngắm nhỏ chạy theo con trỏ thật. Tắt trên màn cảm ứng và khi giảm chuyển động. */
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const el = ref.current
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => {
      x(e.clientX); y(e.clientY)
      const hot = !!e.target.closest?.('a, button')
      // Trên ảnh chân dung đã có khung ngắm lớn; trong hộp thoại thì khung này nằm bên dưới
      el.classList.toggle('on', hot || !e.target.closest?.('.hero-portrait, dialog'))
      el.classList.toggle('hot', hot)
    }
    const out = () => el.classList.remove('on')
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    return () => {
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', out)
    }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true"><span className="corners" /></div>
}
