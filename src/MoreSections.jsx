import { useEffect, useRef, useState } from 'react'
import DeveloperCard from './DeveloperCard'
import WanderingButterfly from './WanderingButterfly'
import Bookshelf from './Bookshelf'

const EMAIL = 'wisdomugo2020@gmail.com'
const PRICE = '$500'

// One book per project: change the titles, authors and links to yours
const PROJECTS = [
  { id: 'one', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', color: '#1f3b34', type: 'serif', url: '#' },
  { id: 'two', title: 'Pride and Prejudice', author: 'Jane Austen', color: '#e9dcc0', type: 'serif', url: '#' },
  { id: 'three', title: 'Moby-Dick', author: 'Herman Melville', color: '#1e2a4a', type: 'serif', url: '#' },
  { id: 'four', title: 'Frankenstein', author: 'Mary Shelley', color: '#4a2a45', type: 'serif', url: '#' },
  { id: 'five', title: 'Walden', author: 'Henry David Thoreau', color: '#7a8f78', type: 'sans', url: '#' },
]

// Slides its content up from the bottom, every time it scrolls into view
function Reveal({ side, id, width = 'max-w-xs', children }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.2) setShow(true)
        else if (!entry.isIntersecting) setShow(false)
      },
      { threshold: [0, 0.2] },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} id={id} className={`w-full ${width} ${side === 'right' ? 'self-end' : 'self-start'}`}>
      <div className={`motion-safe:transition-[translate,opacity] motion-safe:duration-1000 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${show ? 'translate-y-0 opacity-100' : 'motion-safe:translate-y-32 motion-safe:opacity-0'}`}>
        {children}
      </div>
    </div>
  )
}

const Arrow = () => <span className="material-symbols-outlined text-label-lg!" aria-hidden="true">arrow_forward</span>

const button = '[text-shadow:none] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-white text-black font-label text-label-md transition-opacity hover:opacity-90'

function WriteUp({ label, title, children }) {
  return (
    <div className="flex flex-col items-start gap-gutter-md [text-shadow:0_1px_12px_rgb(0_0_0/0.9)]">
      <div className="flex flex-col gap-gutter-sm">
        <h2 className="font-body text-label-md uppercase tracking-widest opacity-80">{label}</h2>
        <h3 className="font-headline text-headline-md text-balance">{title}</h3>
      </div>
      {children}
    </div>
  )
}

const Text = ({ children }) => <p className="font-body text-body-md opacity-90 text-pretty">{children}</p>

export default function MoreSections() {
  return (
    // One column: each block starts below the last, alternating right and left
    <div className="relative flex w-full flex-col gap-section px-gutter-lg md:px-gutter-xl py-section text-white">
      <Reveal side="right" id="about">
        <WriteUp label="The Signature Suit" title="Cut for presence, tailored to move with you.">
          <Text>Woven from breathable high-twist wool with a sculpted shoulder and full canvas drape, every Drama Owns suit is engineered to hold its sharp line from first entrance to final curtain.</Text>
          <a href="#collection" className={button}>Explore the Suit <Arrow /></a>
        </WriteUp>
      </Reveal>

      <Reveal side="left" id="history">
        <WriteUp label="From the Archive" title="The Lounge Suit, from the nineteenth century">
          <Text>In the early nineteenth century, the English dandy George “Beau” Brummell championed a new restraint in men’s dress. He set aside the ornament of the court in favour of plain cloth, close fit and careful finish, and in doing so laid the ground for modern tailoring.</Text>
          <Text>The lounge suit itself emerged later in the century in Britain, where it was first regarded as informal clothing for country life and sport. By the early twentieth century it had displaced the black frock coat as everyday dress. Cloth developed alongside cut: in 1907, Martin Sons &amp; Co patented Fresco, an open, high-twist wool intended to keep its wearer cool.</Text>
        </WriteUp>
      </Reveal>

      <Reveal side="right" id="collection">
        <WriteUp label="The Two-Piece" title="Clean in line, certain in presence.">
          <Text>Jacket and trousers cut from one cloth, with a sharp line from shoulder to hem. The one you reach for when the room should notice.</Text>
          <p className="font-headline text-title-lg">{PRICE}</p>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Enquiry: The Two-Piece')}`} className={button}>Enquire <Arrow /></a>
        </WriteUp>
      </Reveal>

      <Reveal side="left" id="contact">
        <DeveloperCard name="Wisdom Ochiabuto" email={EMAIL} hireHref={`mailto:${EMAIL}`} liveClock />
      </Reveal>

      <Reveal side="right" id="projects" width="max-w-xl">
        <div className="dark relative flex flex-col items-center gap-gutter-md py-section">
          <WanderingButterfly />
          <h2 className="font-headline text-headline-md text-center text-balance [text-shadow:0_1px_12px_rgb(0_0_0/0.9)]">Check out other stunning projects</h2>
          <Bookshelf
            books={PROJECTS}
            scale={0.4}
            ariaLabel="Other projects"
            actions={(book) => (
              <a href={book.url} target="_blank" rel="noopener noreferrer" className={button}>
                Visit website <Arrow />
              </a>
            )}
          />
        </div>
      </Reveal>
    </div>
  )
}