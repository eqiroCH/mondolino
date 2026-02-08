import { useCallback, useMemo, useRef, useState } from 'react'

export default function Carousel({ images, aspect = '16 / 9', showThumbnails = true }) {
  const safeImages = useMemo(() => (Array.isArray(images) ? images : []), [images])
  const [idx, setIdx] = useState(0)
  const pointer = useRef({ active: false, startX: 0, deltaX: 0 })

  const clampIndex = useCallback(
    (next) => {
      if (!safeImages.length) return 0
      const n = ((next % safeImages.length) + safeImages.length) % safeImages.length
      return n
    },
    [safeImages.length],
  )

  const go = useCallback((next) => setIdx(clampIndex(next)), [clampIndex])
  const prev = useCallback(() => go(idx - 1), [go, idx])
  const next = useCallback(() => go(idx + 1), [go, idx])

  const onPointerDown = (e) => {
    pointer.current = { active: true, startX: e.clientX, deltaX: 0 }
  }
  const onPointerMove = (e) => {
    if (!pointer.current.active) return
    pointer.current.deltaX = e.clientX - pointer.current.startX
  }
  const onPointerUp = () => {
    if (!pointer.current.active) return
    const { deltaX } = pointer.current
    pointer.current.active = false
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) prev()
      else next()
    }
  }

  if (!safeImages.length) return null
  const current = safeImages[idx]

  return (
    <div className="carousel">
      <div
        className="carousel-main"
        style={{ aspectRatio: aspect }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <button className="carousel-arrow left" onClick={prev} aria-label="Vorheriges Bild">
          ‹
        </button>

        <img src={current.src} alt={current.alt ?? ''} draggable={false} />

        <button className="carousel-arrow right" onClick={next} aria-label="Nächstes Bild">
          ›
        </button>
      </div>

      {showThumbnails ? (
        <div className="carousel-thumbs" aria-label="Vorschaubilder">
          {safeImages.map((img, i) => (
            <button
              key={`${img.alt ?? 'img'}-${i}`}
              className={`carousel-thumb ${i === idx ? 'active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Bild ${i + 1}`}
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

