import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

export default function WelcomeSection() {
  const { groom, bride, invitationMessage } = weddingData.couple

  return (
    <SectionReveal className="text-center mb-12 pt-8">
      <motion.div
        className="w-[78px] h-[78px] mx-auto mb-4 rounded-full flex items-center justify-center text-rose-dark"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #fff7f0, #f5d5cb)',
          border: '2px solid #e6c45e',
          boxShadow: '0 8px 20px rgba(183, 110, 121, 0.2)',
        }}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <span className="text-[2rem] leading-none">ॐ</span>
      </motion.div>

      <motion.p
        className="font-sans text-[0.72rem] tracking-[4px] uppercase text-ink-soft mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Shubh Vivah
      </motion.p>

      <motion.h2
        className="font-script text-5xl text-rose-dark leading-none my-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.8 }}
      >
        {groom.firstName}
        <span className="font-serif text-4xl text-gold mx-2 align-middle">&</span>
        {bride.firstName}
      </motion.h2>

      <motion.div
        className="flex flex-wrap justify-center items-center gap-6 my-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.7 }}
      >
        <div>
          <p className="font-sans text-[0.68rem] tracking-[2px] uppercase text-ink-soft mb-1">Son of</p>
          <p className="text-ink-mid font-medium">{groom.parents}</p>
        </div>
        <span className="text-gold text-xl">•</span>
        <div>
          <p className="font-sans text-[0.68rem] tracking-[2px] uppercase text-ink-soft mb-1">Daughter of</p>
          <p className="text-ink-mid font-medium">{bride.parents}</p>
        </div>
      </motion.div>

      <motion.p
        className="italic text-lg text-ink-mid border-t border-b border-dashed border-gold/50 py-4 px-2 max-w-[480px] mx-auto"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        "{invitationMessage}"
      </motion.p>
    </SectionReveal>
  )
}