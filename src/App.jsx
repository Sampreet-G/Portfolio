import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TechTicker from './components/TechTicker.jsx'
import SectionDivider from './components/SectionDivider.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'

const GitHubActivity = lazy(() => import('./components/GitHubActivity.jsx'))
const Blog = lazy(() => import('./components/Blog.jsx'))
const CommandPalette = lazy(() => import('./components/CommandPalette.jsx'))
const InteractiveTerminal = lazy(() => import('./components/InteractiveTerminal.jsx'))

export default function App() {
  const progressRef = useRef(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [terminalModalOpen, setTerminalModalOpen] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [selectedCertId, setSelectedCertId] = useState(null)

  // Efficient scroll progress indicator without React state re-renders
  useEffect(() => {
    let ticking = false
    const updateProgress = () => {
      ticking = false
      const el = document.documentElement
      const maxScroll = el.scrollHeight - el.clientHeight
      const ratio = maxScroll > 0 ? Math.min(Math.max(el.scrollTop / maxScroll, 0), 1) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openCertificateFromExperience = (certId) => {
    document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' })
    setSelectedCertId(certId)
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          zIndex: 10000,
          background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
          pointerEvents: 'none',
        }}
      />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main-content" tabIndex={-1}>
        <Hero
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalModalOpen(true)}
        />
        <TechTicker />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider flip={true} />
        <Projects
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <SectionDivider />
        <Experience onOpenCertificate={openCertificateFromExperience} />
        <SectionDivider flip={true} />
        <Suspense fallback={null}>
          <GitHubActivity />
        </Suspense>
        <SectionDivider />
        <Certifications
          selectedCertId={selectedCertId}
          onSelectCert={setSelectedCertId}
        />
        <SectionDivider flip={true} />
        <Suspense fallback={null}>
          <Blog />
        </Suspense>
        <SectionDivider />
        <Contact />
      </main>

      <Footer
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalModalOpen(true)}
      />

      <Suspense fallback={null}>
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(id) => setSelectedProjectId(id)}
          onOpenTerminal={() => setTerminalModalOpen(true)}
        />
      </Suspense>

      <Modal
        isOpen={terminalModalOpen}
        onClose={() => setTerminalModalOpen(false)}
        title="Interactive Portfolio Terminal"
        subtitle="Simulated Shell · Safe Client-Side Commands"
        maxWidth={720}
      >
        <Suspense fallback={null}>
          <InteractiveTerminal autoFocus={true} />
        </Suspense>
      </Modal>
    </>
  )
}
