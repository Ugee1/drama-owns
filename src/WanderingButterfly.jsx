import { useEffect, useRef, useState } from 'react'
import Butterfly from './Butterfly'

const SIZE = 40 // butterfly size in pixels
const rand = (min, max) => min + Math.random() * (max - min)

// Flies at random inside its parent box, and sometimes lands on the heading or a book
export default function WanderingButterfly() {
  const ref = useRef(null)
  const [behavior, setBehavior] = useState('flap')

  useEffect(() => {
    const el = ref.current
    const box = el.parentElement
    const pos = { x: SIZE, y: SIZE }
    let angle = 60 // head direction: 0 is up, 90 right, -90 left
    let side = 1 // 1 heading right, -1 heading left
    let target = { x: box.clientWidth / 2, y: 40, land: false }
    let speed = 60
    let restUntil = 0
    let changeAt = 0
    let last = performance.now()
    let frame = 0

    const place = () => {
      // 35deg cancels the drawing's built-in tilt
      el.style.transform = `translate(${pos.x - SIZE / 2}px, ${pos.y - SIZE / 2}px) rotate(${angle + 35}deg)`
    }

    const chooseTarget = (now) => {
      const w = box.clientWidth
      const h = box.clientHeight
      speed = rand(25, 110)
      changeAt = now + rand(700, 2800)
      setBehavior(Math.random() < 0.2 ? 'glide' : 'flap')

      const perches = box.querySelectorAll('h2, [role="button"]')
      if (perches.length && Math.random() < 0.25) {
        const perch = perches[Math.floor(Math.random() * perches.length)]
        const a = perch.getBoundingClientRect()
        const b = box.getBoundingClientRect()
        const isBook = perch.tagName !== 'H2'
        target = {
          x: a.left - b.left + a.width * (isBook ? 0.5 : rand(0.1, 0.9)),
          y: (isBook ? a.bottom - 78 : a.top) - b.top - 6,
          land: true,
        }
        changeAt = now + 8000 // give it time to get there
      } else {
        target = { x: rand(SIZE, w - SIZE), y: rand(SIZE, h - SIZE), land: false }
      }
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      if (restUntil) {
        if (now < restUntil) return
        restUntil = 0
        chooseTarget(now)
        target.land = false // fly off before landing again
      }

      const dx = target.x - pos.x
      const dy = target.y - pos.y
      const far = Math.hypot(dx, dy)

      if (target.land && far < 2) {
        restUntil = now + rand(1500, 5000)
        angle = rand(-20, 20)
        setBehavior('perch')
        place()
        return
      }
      if (now > changeAt || (!target.land && far < 20)) chooseTarget(now)

      if (target.land && far < 16) {
        // last few pixels: settle upright onto the perch
        angle -= angle * Math.min(dt * 5, 1)
        pos.x += dx * Math.min(dt * 4, 1)
        pos.y += dy * Math.min(dt * 4, 1)
        place()
        return
      }

      // turn the head toward the target; it never tips past sideways
      if (Math.abs(dx) > 12) side = Math.sign(dx)
      const tilt = dy < 0 ? Math.min(Math.max((Math.atan2(Math.abs(dx), -dy) * 180) / Math.PI, 20), 80) : 80
      const wobble = Math.sin(now / 170) * 8 + Math.sin(now / 410) * 7
      angle += (side * tilt + wobble - angle) * Math.min(dt * 4, 1)
      angle = Math.min(Math.max(angle, -88), 88)

      // fly only the way the head points, and sink a little to go down
      const pace = target.land ? Math.min(speed, far * 1.5 + 10) : speed
      const radians = (angle * Math.PI) / 180
      const sink = dy > 0 ? Math.min(dy * 2, pace * 0.8) : 0
      pos.x += Math.sin(radians) * pace * dt
      pos.y += (sink - Math.cos(radians) * pace) * dt + Math.sin(now / 130) * 18 * dt // flutter
      pos.x = Math.min(Math.max(pos.x, SIZE / 2), box.clientWidth - SIZE / 2)
      pos.y = Math.min(Math.max(pos.y, SIZE / 2), box.clientHeight - SIZE / 2)
      place()
    }

    place()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame = requestAnimationFrame(tick)
    }
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20" style={{ width: SIZE }}>
      <Butterfly variant="lines" behavior={behavior} float={false} size={SIZE} interactive={false} />
    </div>
  )
}