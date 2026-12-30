import { ArrowRight, Download } from 'lucide-react'
import { projects } from '../content.js'
import { reports } from '../files.js'
import Thumb from './Thumb.jsx'

export default function Projects({ onOpen }) {
  return (
    <section id="projects" data-nav="projects" className="border-t border-line py-24 lg:py-40">
      <div className="wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between" data-reveal>
          <h2 className="headline">Selected<br />projects<span className="text-red">.</span></h2>
          <p className="max-w-64 text-lg text-mute lg:pb-4 lg:text-right">Six projects. One digital learning journey.</p>
        </div>

        <div data-stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 xl:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="flex">
              <article className="tile flex w-full flex-col">
                <span className="corners z-10" />
                <div className="thumb overflow-hidden border-b border-line"><Thumb id={p.id} /></div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <div className="flex items-start gap-4">
                    <span className="font-display text-5xl leading-none text-red">0{p.id}</span>
                    <p className="pt-0.5 leading-snug font-semibold text-mute">{p.topic}</p>
                  </div>
                  <h3 className="mt-5 text-[1.375rem] leading-snug font-extrabold text-balance">{p.title}</h3>
                  <p className="mt-3 line-clamp-4 text-[.9375rem] text-mute">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <button type="button" className="btn" onClick={() => onOpen(p.id)} aria-haspopup="dialog" aria-label={`View project 0${p.id}: ${p.title}`}>
                      View project <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    {reports[p.id] && (
                      <a className="btn" href={reports[p.id]} target="_blank" rel="noreferrer">PDF <Download size={18} aria-hidden="true" /></a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
