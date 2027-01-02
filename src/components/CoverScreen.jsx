
import { motion } from 'framer-motion'
import { Sparkles, MailOpen } from 'lucide-react'
import { weddingData } from '../data/weddingData'

export default function CoverScreen({ onOpen }) {
  const { groom, bride, dateShort } = weddingData.couple

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      style={{
        background: `
          radial-gradient(circle at 20% 15%, rgba(245, 213, 203, 0.6) 0%, transparent 45%),
          radial-gradient(circle at 85% 90%, rgba(230, 196, 94, 0.15) 0%, transparent 45%),
          linear-gradient(145deg, #fff7f0 0%, #fce9e0 100%)
        `,
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      <motion.div
        className="relative max-w-[440px] w-full px-5 sm:px-8 pt-10 sm:pt-12 pb-8 sm:pb-10 text-center rounded-[18px]"
        style={{
          background: 'rgba(255, 252, 249, 0.85)',
          border: '1.5px solid rgba(197, 160, 40, 0.45)',
          boxShadow: '0 0 0 4px rgba(255, 252, 249, 0.6), 0 0 0 5.5px rgba(197, 160, 40, 0.25), 0 25px 60px -15px rgba(183, 110, 121, 0.35)',
        }}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Sparkles className="absolute top-3.5 left-3.5 w-4 h-4 text-gold opacity-55 -rotate-45" />
        <Sparkles className="absolute top-3.5 right-3.5 w-4 h-4 text-gold opacity-55 rotate-45" />
        <Sparkles className="absolute bottom-3.5 left-3.5 w-4 h-4 text-gold opacity-55 -rotate-[135deg]" />
        <Sparkles className="absolute bottom-3.5 right-3.5 w-4 h-4 text-gold opacity-55 rotate-[135deg]" />

        <motion.div
          className="w-[88px] h-[88px] mx-auto mb-5 rounded-full flex items-center justify-center text-rose-dark"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #fff7f0, #f5d5cb)',
            border: '2px solid #e6c45e',
          }}
          animate={{
            boxShadow: [
              '0 8px 22px rgba(183, 110, 121, 0.25), inset 0 0 20px rgba(197, 160, 40, 0.12)',
              '0 8px 32px rgba(183, 110, 121, 0.45), inset 0 0 26px rgba(197, 160, 40, 0.2)',
              '0 8px 22px rgba(183, 110, 121, 0.25), inset 0 0 20px rgba(197, 160, 40, 0.12)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[2.6rem] leading-none">ॐ</span>
        </motion.div>

        <p className="font-sans text-[0.65rem] sm:text-[0.72rem] tracking-[3px] sm:tracking-[4px] uppercase text-ink-soft mb-3">
          Together with families
        </p>

        {/* Bride first, Groom second */}
        <h1 className="font-script text-[clamp(2.5rem,8vw,3rem)] leading-[1.15] text-rose-dark my-3 flex flex-wrap justify-center items-center gap-x-2">
          <span>{bride.firstName}</span>
          <span className="font-serif text-2xl text-gold">संग</span>
          <span>{groom.firstName}</span>
        </h1>

        <div className="w-[60px] h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-5" />

        <p className="font-sans tracking-[3px] sm:tracking-[4px] text-sm text-ink-soft">
          {dateShort}
        </p>

        <motion.button
          onClick={onOpen}
          className="mt-6 px-8 sm:px-10 py-4 rounded-full font-sans text-[0.95rem] tracking-[1px] text-[#2e1e14] inline-flex items-center justify-center gap-2.5 cursor-pointer max-w-full"
          style={{
            background: 'linear-gradient(135deg, #d9b8a4, #c9a48e)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
          }}
          animate={{
            boxShadow: [
              '0 8px 18px rgba(183, 110, 121, 0.2)',
              '0 14px 28px rgba(183, 110, 121, 0.5)',
              '0 8px 18px rgba(183, 110, 121, 0.2)',
            ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <MailOpen className="w-4 h-4 shrink-0" />
          Open Invitation
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
