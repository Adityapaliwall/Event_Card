import { Calendar, Clock, MapPin } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

export default function GrandReception() {
  const { date, time, venue } = weddingData.reception
  return (
    <SectionReveal className="mb-12">
      <div
        className="rounded-tl-[40px] rounded-br-[40px] rounded-tr-lg rounded-bl-lg px-7 py-12 text-center"
        style={{
          background: `
            radial-gradient(circle at 15% 10%, rgba(245, 213, 203, 0.5) 0%, transparent 45%),
            radial-gradient(circle at 85% 90%, rgba(230, 196, 94, 0.18) 0%, transparent 45%),
            linear-gradient(145deg, rgba(255, 252, 249, 0.92), rgba(252, 233, 224, 0.9))
          `,
          border: '1.5px solid rgba(197, 160, 40, 0.35)',
          boxShadow: '0 20px 45px -15px rgba(183, 110, 121, 0.3)',
        }}
      >
        <p className="font-sans text-[0.72rem] tracking-[4px] uppercase text-ink-soft mb-2">
          You are invited to
        </p>
        <h2 className="font-script text-5xl text-rose-dark leading-none mb-6">
          Grand Reception
        </h2>
        <div className="flex flex-col gap-3 items-center">
          <p className="font-sans text-[0.92rem] text-ink-mid flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-gold" /> {date}
          </p>
          <p className="font-sans text-[0.92rem] text-ink-mid flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-gold" /> {time}
          </p>
          <p className="font-sans text-[0.92rem] text-ink-mid flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-gold" /> {venue}
          </p>
        </div>
      </div>
    </SectionReveal>
  )
}