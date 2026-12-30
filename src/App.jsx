import { useEffect, useRef, useState } from 'react'
import { setupMotion } from './motion.js'
import { projects } from './content.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Goals from './components/Goals.jsx'
import Projects from './components/Projects.jsx'
import ProjectSheet from './components/ProjectSheet.jsx'
import Skills from './components/Skills.jsx'
import Quote from './components/Quote.jsx'
import Contact from './components/Contact.jsx'
import Cursor from './components/Cursor.jsx'

// Mỗi dự án có đường dẫn riêng: .../#du-an-3 mở thẳng dự án 3
const fromHash = () => {
  const id = Number(location.hash.match(/^#du-an-(\d)$/)?.[1])
  return projects.some((p) => p.id === id) ? id : null
}

export default function App() {
  const root = useRef(null)
  const [openId, setOpenId] = useState(null)

  useEffect(() => setupMotion(root.current), [])
  useEffect(() => {
    const sync = () => setOpenId(fromHash())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const show = (id) => {
    history.replaceState(null, '', id ? `#du-an-${id}` : location.pathname + location.search)
    setOpenId(id)
  }

  return (
    <div ref={root}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-red focus:px-4 focus:py-2">
        Đến nội dung chính
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Goals />
        <Projects onOpen={show} />
        <Skills />
        <Quote />
      </main>
      <Contact />
      <ProjectSheet id={openId} onChange={show} />
      <Cursor />
    </div>
  )
}
