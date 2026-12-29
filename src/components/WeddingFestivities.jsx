import { motion } from 'framer-motion'
import {Sparkles, Sun, Flame, Music, Heart,Calendar, Clock, MapPin,} from 'lucide-react'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

const iconMap = { Sparkles, Sun, Flame, Music, Heart }

const themeStyles = {
  mehendi: { border: '#7a9b5e', iconColor: '#4f7a2f' },
  haldi: { border: '#e6c45e', iconColor: '#b8962a' },
  ghat: { border: '#9e5e5a', iconColor: '#7a3830' },
  mata: { border: '#e08a4f', iconColor: '#b8632a' },
  sangeet: { border: '#8b6bb7', iconColor: '#5e3d8f' },
  wedding: { border: '#c5a028', iconColor: '#6e2c38' },
}

export default function WeddingFestivities() {
  return (
    <SectionReveal className="mb-12">
      <h2 className="font-script text-4xl text-rose-dark text-center leading-none mb-2">
        Wedding Festivities
      </h2>
      <p className="font-sans text-[0.8rem] tracking-[3px] uppercase text-ink-soft text-center mb-6">
        Join us in these joyful celebrations
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {weddingData.events.map((ev, i) => {
          const Icon = iconMap[ev.icon] || Sparkles
          const style = themeStyles[ev.theme] || themeStyles.wedding
          return (
            <motion.div
              key={ev.id}
              className="relative p-6 rounded-tl-[26px] rounded-br-[26px] rounded-tr-lg rounded-bl-lg"
              style={{
                background: 'rgba(255, 252, 249, 0.85)',
                borderLeft: `5px solid ${style.border}`,
                boxShadow: '0 12px 22px rgba(183, 110, 121, 0.12)',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 18px 30px rgba(183, 110, 121, 0.22)' }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center mb-3"
                style={{
                  background: 'rgba(255, 245, 238, 0.9)',
                  border: `1.5px solid ${style.border}`,
                  color: style.iconColor,
                }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-script text-3xl text-rose-dark leading-none mb-2">
                {ev.name}
              </h3>
              <p className="font-sans text-[0.82rem] text-ink-mid flex items-center gap-2 my-1">
                <Calendar className="w-3 h-3 text-gold" /> {ev.date}
              </p>
              <p className="font-sans text-[0.82rem] text-ink-mid flex items-center gap-2 my-1">
                <Clock className="w-3 h-3 text-gold" /> {ev.time}
              </p>
              <p className="font-sans text-[0.82rem] text-ink-mid flex items-center gap-2 my-1">
                <MapPin className="w-3 h-3 text-gold" /> {ev.venue}
              </p>
              {ev.dress && (
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#f5e1d6] font-sans text-[0.72rem] text-[#5f3e32] tracking-wide">
                  Dress code: {ev.dress}
                </span>
              )}
            </motion.div>
          )
        })}
      </div>
    </SectionReveal>
  )
}
