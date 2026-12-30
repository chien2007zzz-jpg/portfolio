import { ArrowUp, ArrowUpRight, BriefcaseBusiness, CodeXml, Mail } from 'lucide-react'
import { contact, profile } from '../content.js'
import { scrollToId } from '../motion.js'

const icons = { email: Mail, github: CodeXml, linkedin: BriefcaseBusiness }

export default function Contact() {
  return (
    <footer id="contact" data-nav="contact" className="pt-24 pb-8 lg:pt-40">
      <div className="wrap">
        <h2 className="headline lg:text-[clamp(8rem,15.5vw,15.5rem)]" data-reveal>Let’s<br className="lg:hidden" /> connect<span className="text-red">.</span></h2>
        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="vn-display text-4xl">{profile.name.join(' ')}</p>
            {contact.lines.map((l) => <p key={l} className="mt-3 max-w-[32rem] text-mute">{l}</p>)}
            <p className="mt-8 text-xl font-bold">{contact.thanks}</p>
          </div>
          <div className="lg:col-span-6" data-reveal>
            {contact.links.map((l) => {
              const Icon = icons[l.icon]
              const Row = l.href ? 'a' : 'div'
              return (
                <Row key={l.label} {...(l.href ? { href: l.href, target: '_blank', rel: 'noreferrer' } : {})} className="contact-row flex min-h-18 items-center gap-5 border-b border-line py-4 first:border-t">
                  <Icon size={22} strokeWidth={1.6} className="shrink-0 text-red" aria-hidden="true" />
                  <span className="w-24 shrink-0 font-bold">{l.label}</span>
                  <span className={`min-w-0 flex-1 break-words ${l.href ? '' : 'text-mute'}`}>{l.value || 'Sẽ cập nhật'}</span>
                  {l.href && <ArrowUpRight size={22} aria-hidden="true" />}
                </Row>
              )
            })}
          </div>
        </div>
        <div className="mt-20 flex items-center justify-between gap-6 border-t border-line pt-6 text-sm text-mute">
          <p>© 2026 Dương Văn Chiến</p>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToId('home') }} className="flex min-h-11 items-center gap-2 font-bold text-paper transition-colors hover:text-[#ff3b49]">Về đầu trang <ArrowUp size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
