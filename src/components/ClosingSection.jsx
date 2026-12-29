import { Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

export default function ClosingSection() {
  return (
    <SectionReveal className="mb-8">
      <div
        className="text-center px-7 py-12 rounded-tl-[60px] rounded-br-[60px] rounded-tr-lg rounded-bl-lg"
        style={{
          background: 'linear-gradient(145deg, rgba(255, 252, 249, 0.85), rgba(252, 233, 224, 0.7))',
          border: '1px solid rgba(197, 160, 40, 0.25)',
          boxShadow: '0 15px 35px -12px rgba(183, 110, 121, 0.22)',
        }}
      >
        <Sparkles className="w-7 h-7 text-gold mx-auto mb-2 animate-slowSpin" />
        <h2 className="font-script text-5xl text-rose-dark leading-none mb-3">Thank You</h2>
        <p className="text-lg text-ink-mid mb-4">We look forward to celebrating with you!</p>
        <p className="font-sans tracking-[1.5px] text-ink-soft text-sm">
          {weddingData.families}
        </p>
      </div>
    </SectionReveal>
  )
}