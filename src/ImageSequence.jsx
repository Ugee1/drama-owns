import { useEffect, useRef } from 'react'

// Set this to the total number of pictures in public/sequence
const FRAME_COUNT = 144
const framePath = (i) => `/sequence/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`

export default function ImageSequence({ trackRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const track = trackRef.current
    const ctx = canvas.getContext('2d')
    let request = 0
    // phones load every second picture, to save data and memory
    const count = window.innerWidth < 768 ? Math.ceil(FRAME_COUNT / 2) : FRAME_COUNT

    // Draw the frame that matches the scroll position
    const draw = () => {
      request = 0
      // total scroll distance covering both sections
      const distance = track.offsetHeight - canvas.clientHeight
      const progress = Math.min(Math.max(-track.getBoundingClientRect().top / distance, 0), 1)
      let index = Math.round(progress * (count - 1))

      // if that frame is still loading, use the closest earlier one
      while (index > 0 && !(frames[index].complete && frames[index].naturalWidth)) index--
      const img = frames[index]
      if (!img.complete || !img.naturalWidth) return

      const { width: cw, height: ch } = canvas
      const portrait = ch > cw
      // fill the screen; on upright phones zoom less, so more of him stays visible
      const cover = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const scale = portrait ? Math.min(cover, (cw / img.naturalWidth) * 2.2) : cover
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      // keep the man (about 45% from the left) in view
      const x = Math.min(Math.max(cw / 2 - w * 0.45, cw - w), 0)
      const y = (ch - h) * (portrait ? 0.35 : 0.5)

      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, cw, ch)
      ctx.drawImage(img, x, y, w, h)

      // soften the picture's top and bottom edges into the black
      if (h < ch - 1) {
        const edge = h * 0.12
        for (const [from, to] of [[y, y + edge], [y + h, y + h - edge]]) {
          const fade = ctx.createLinearGradient(0, from, 0, to)
          fade.addColorStop(0, '#000')
          fade.addColorStop(1, 'rgba(0,0,0,0)')
          ctx.fillStyle = fade
          ctx.fillRect(0, Math.min(from, to), cw, edge)
        }
      }
    }

    const schedule = () => {
      if (!request) request = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * ratio
      canvas.height = canvas.clientHeight * ratio
      schedule()
    }

    // preload every frame
    const frames = Array.from({ length: count }, (_, i) => {
      const img = new Image()
      img.onload = schedule
      img.src = framePath(Math.round((i * (FRAME_COUNT - 1)) / Math.max(count - 1, 1)))
      return img
    })

    resize()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      frames.forEach((img) => (img.onload = null))
    }
  }, [trackRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
}