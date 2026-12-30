import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Download, X } from 'lucide-react'
import { projects } from '../content.js'
import { evidence, reports } from '../files.js'
import { pauseScroll, resumeScroll } from '../motion.js'
import Thumb from './Thumb.jsx'

const Block = ({ title, children }) => (
  <div className="border-t border-line pt-4">
    <h3 className="font-bold text-[#ff3b49]">{title}</h3>
    <div className="mt-2 text-[#dcdcdc]">{children}</div>
  </div>
)

export default function ProjectSheet({ id, onChange }) {
  const dialog = useRef(null)
  const body = useRef(null)
  const [shown, setShown] = useState(null)

  useEffect(() => {
    const d = dialog.current
    if (id) {
      setShown(id)
      d.classList.remove('closing')
      if (!d.open) { d.showModal(); pauseScroll(); document.documentElement.style.overflow = 'hidden' }
      body.current?.scrollTo(0, 0)
      return
    }
    if (!d.open) return
    d.classList.add('closing')
    const t = setTimeout(() => d.close(), 200)
    resumeScroll()
    document.documentElement.style.overflow = ''
    return () => clearTimeout(t)
  }, [id])

  const p = projects.find((x) => x.id === shown)
  const step = (n) => onChange(((shown - 1 + n + projects.length) % projects.length) + 1)
  const pics = (p && evidence[p.id]) || []

  return (
    <dialog
      ref={dialog} className="sheet" aria-labelledby="sheet-title"
      onCancel={(e) => { e.preventDefault(); onChange(null) }}
      onClick={(e) => e.target === dialog.current && onChange(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
    >
      {p && (
        <>
          <div className="flex shrink-0 items-center justify-between border-b border-line pl-5 lg:pl-8">
            <p className="py-3 leading-snug font-semibold text-mute"><span className="mr-3 font-display text-2xl font-normal text-red">0{p.id}</span>{p.topic}</p>
            <button type="button" className="grid size-14 shrink-0 place-items-center border-l border-line transition-colors hover:bg-red" onClick={() => onChange(null)} aria-label="Đóng">
              <X aria-hidden="true" />
            </button>
          </div>

          <div ref={body} tabIndex={-1} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
            <div className="grid gap-8 p-5 lg:grid-cols-12 lg:gap-12 lg:p-8">
              <div className="lg:col-span-5">
                <div className="thumb border border-line"><Thumb id={p.id} /></div>
                <h2 id="sheet-title" className="mt-6 text-3xl leading-tight font-extrabold text-balance lg:text-4xl">{p.title}</h2>
                {reports[p.id] && (
                  <a className="btn btn-red mt-6" href={reports[p.id]} target="_blank" rel="noreferrer">Xem báo cáo PDF <Download size={18} aria-hidden="true" /></a>
                )}
              </div>
              <div className="space-y-6 lg:col-span-7">
                <p className="text-lg leading-relaxed">{p.summary}</p>
                <Block title="Mục tiêu">{p.goal}</Block>
                <Block title="Quá trình thực hiện">
                  <ul className="space-y-2">
                    {p.process.map((s) => (
                      <li key={s} className="relative pl-6 before:absolute before:top-[.7em] before:left-0 before:h-0.5 before:w-3 before:bg-red">{s}</li>
                    ))}
                  </ul>
                </Block>
                <Block title="Sản phẩm">{p.output}</Block>
                <Block title="Điều mình rút ra">{p.learned}</Block>
              </div>
              {pics.length > 0 && (
                <div className="lg:col-span-12">
                  <h3 className="font-bold text-[#ff3b49]">Ảnh minh chứng</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pics.map((src, i) => (
                      <a key={src} href={src} target="_blank" rel="noreferrer" className="block border border-line transition-colors hover:border-red">
                        <img src={src} alt={`Minh chứng ${i + 1} của dự án 0${p.id}`} loading="lazy" className="w-full" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 border-t border-line font-bold">
            <button type="button" className="flex min-h-14 flex-1 items-center gap-3 px-5 transition-colors hover:bg-red lg:px-8" onClick={() => step(-1)}><ArrowLeft size={18} aria-hidden="true" /> Dự án trước</button>
            <button type="button" className="flex min-h-14 flex-1 items-center justify-end gap-3 border-l border-line px-5 transition-colors hover:bg-red lg:px-8" onClick={() => step(1)}>Dự án sau <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </>
      )}
    </dialog>
  )
}
