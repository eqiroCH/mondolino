import Carousel from '../components/Carousel'
import { svgPlaceholderDataUri } from '../utils/placeholders'

const indoorImages = Array.from({ length: 12 }).map((_, i) => ({
  src: svgPlaceholderDataUri({
    text: `Aktivitäten Drinnen – Bild ${i + 1}`,
    width: 1200,
    height: 700,
  }),
  alt: `Aktivitäten Drinnen – Platzhalter ${i + 1}`,
}))

const outdoorImages = Array.from({ length: 12 }).map((_, i) => ({
  src: svgPlaceholderDataUri({
    text: `Aktivitäten im Freien – Bild ${i + 1}`,
    width: 1200,
    height: 700,
  }),
  alt: `Aktivitäten im Freien – Platzhalter ${i + 1}`,
}))

export default function FotosPage() {
  return (
    <div className="page page-fotos">
      <h2 className="page-title">Fotos</h2>

      <section className="photo-section">
        <h3 className="section-heading-orange">Aktivitäten Drinnen</h3>
        <Carousel images={indoorImages} aspect="16 / 9" showThumbnails />
      </section>

      <section className="photo-section">
        <h3 className="section-heading-orange">Aktivitäten im Freien</h3>
        <Carousel images={outdoorImages} aspect="16 / 9" showThumbnails />
      </section>
    </div>
  )
}

