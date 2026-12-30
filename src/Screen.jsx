import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import ImageSequence from './ImageSequence'
import MoreSections from './MoreSections'

export default function Screen() {
  const [isDark, setIsDark] = useState(true)
  const sequenceTrack = useRef(null)

  // Always start at the top after a reload
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)
    window.scrollTo(0, 0)
  }, [])

  // Smooth scrolling, including the menu links
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.07 })
    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <>
    {/* First Section (100vh) */}
    {/* Both sections share one pinned background. The toggle stays in the hero. */}
    <div ref={sequenceTrack} className="dark bg-black relative">
    <div className="sticky top-0 h-lvh w-full overflow-hidden">
      <ImageSequence trackRef={sequenceTrack} />
    </div>

    <div className="relative -mt-[100lvh]">
    <div id="home" className="relative h-[200svh]">
    <section className="sticky top-0 h-svh w-full overflow-hidden flex flex-col justify-between px-gutter-lg md:px-gutter-xl py-gutter-md md:py-gutter-xl">
      {/* Top Navigation */}
      <header className="relative w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-gutter-lg gap-y-gutter-md">
        <a href="#home" className="brand-mark text-headline-md uppercase text-light-on-surface dark:text-light-on-primary">
          <span>DRAMA OWNS</span>
        </a>

        <nav aria-label="Primary navigation" className="order-last flex w-full items-center justify-center gap-gutter-xl sm:order-none sm:w-auto md:gap-section">
          <a href="#home" className="font-body text-title-md text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
            <span>Home</span>
          </a>
          <a href="#about" className="font-body text-title-md text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
            <span>About</span>
          </a>
          <a href="#contact" className="font-body text-title-md text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
            <span>Contact</span>
          </a>
        </nav>

        {/* Theme Toggle Pill */}
        <button type="button" role="switch" aria-checked={isDark} onClick={() => setIsDark(!isDark)} aria-label="Toggle dark and light mode" className="cursor-pointer toggle-glow relative inline-flex items-center w-14 h-8 rounded-full bg-light-inverse-surface dark:bg-light-on-primary p-1 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-light-on-primary">
          <span className={`inline-block w-6 h-6 rounded-full bg-light-on-primary dark:bg-dark-surface-container-highest ${isDark ? 'translate-x-6' : 'translate-x-0'} transition-transform duration-state-change ease-state-change`} />
        </button>
      </header>

      {/* Centerpiece Hero */}
      <main className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center py-gutter-md md:py-section">
        <div className="w-full flex flex-col gap-gutter-md">
          <h1 className="w-full flex flex-wrap items-baseline justify-center sm:justify-between gap-x-gutter-xl gap-y-gutter-sm uppercase select-none text-light-on-surface dark:text-light-on-primary">
            <span className="hero-wordmark">DRAMA</span>
            <span className="hero-wordmark">OWNS</span>
          </h1>

          <div className="w-full flex flex-wrap items-center justify-center text-center sm:justify-between gap-gutter-sm md:gap-gutter-md px-gutter-sm md:px-gutter-lg pt-gutter-xs">
            <p className="font-body text-title-md md:text-title-lg text-light-on-surface dark:text-light-on-primary">
              <span>Tailored For Every Defining Moment</span>
            </p>
            <p className="font-body text-title-md md:text-title-lg text-light-on-surface dark:text-light-on-primary">
              <span>Crafted By: DramaOwns</span>
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Bar */}
      <footer className="relative w-full max-w-7xl mx-auto flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <a href="#instagram" aria-label="Instagram" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="#facebook" aria-label="Facebook" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
            </svg>
          </a>
        </div>

        <a href="https://t.me/Drama_Owns_Official" target="_blank" rel="noopener noreferrer" className="font-body text-body-md text-light-on-surface dark:text-light-on-primary hover:opacity-80 transition-opacity duration-state-change ease-state-change">
          <span>t.me/Drama_Owns_Official</span>
        </a>
      </footer>

    </section>
    </div>

    <MoreSections />
    </div>
    </div>
    </>
  )
}