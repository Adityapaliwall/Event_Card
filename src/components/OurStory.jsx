import { Heart } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

export default function OurStory() {
  return (
    <SectionReveal className="mb-12">
      <h2 className="font-script text-4xl text-rose-dark text-center leading-none mb-2">
        Our Story
      </h2>
      <div
        className="rounded-tl-[36px] rounded-br-[36px] rounded-tr-lg rounded-bl-lg px-8 py-10 text-center"
        style={{
          background: 'rgba(255, 252, 249, 0.72)',
          border: '1px solid rgba(197, 160, 40, 0.22)',
          boxShadow: '0 15px 35px -12px rgba(183, 110, 121, 0.22)',
        }}
      >
        <div
          className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-rose-dark"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #fff7f0, #f5d5cb)',
            border: '2px solid #e6c45e',
            boxShadow: '0 8px 20px rgba(183, 110, 121, 0.2)',
          }}
        >
          <Heart className="w-8 h-8" fill="currentColor" />
        </div>
        <p className="italic text-lg text-ink-mid leading-relaxed max-w-[460px] mx-auto">
          {weddingData.couple.story}
        </p>
      </div>
    </SectionReveal>
  )
}