import { MapPin, Navigation } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

export default function HowToReach() {
  const { name, address, mapEmbedUrl, directionsUrl } = weddingData.venue
  return (
    <SectionReveal className="mb-12 text-center">
      <h2 className="font-script text-4xl text-rose-dark text-center leading-none mb-2">
        How to Reach
      </h2>
      <p className="font-serif text-xl font-semibold text-rose-dark mt-2 flex items-center justify-center gap-1">
        <MapPin className="w-5 h-5 text-gold" /> {name}
      </p>
      <p className="font-sans text-[0.9rem] text-ink-mid my-1">{address}</p>
      <div
        className="my-5 rounded-3xl overflow-hidden"
        style={{
          border: '1px solid rgba(197, 160, 40, 0.3)',
          boxShadow: '0 14px 30px rgba(0, 0, 0, 0.08)',
          height: '240px',
        }}
      >
        <iframe
          src={mapEmbedUrl}
          title="Venue Map"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-sans text-[0.9rem] tracking-[1px] text-rose border border-rose hover:bg-rose/10 transition-colors"
      >
        <Navigation className="w-4 h-4" /> Get Directions
      </a>
    </SectionReveal>
  )
}