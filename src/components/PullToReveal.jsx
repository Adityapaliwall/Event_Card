import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, ChevronRight, Hand } from 'lucide-react'
import Countdown from './Countdown'
import { weddingData } from '../data/weddingData'

export default function PullToReveal() {
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [maxX, setMaxX] = useState(0)
  const trackRef = useRef(null)
  const knobRef = useRef(null)

  useEffect(() => {
    const updateMaxX = () => {
      if (trackRef.current && knobRef.current) {
        setMaxX(trackRef.current.clientWidth - knobRef.current.offsetWidth)
      }
    }
    updateMaxX()
    const timers = [setTimeout(updateMaxX, 100), setTimeout(updateMaxX, 500)]
    window.addEventListener('resize', updateMaxX)
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('resize', updateMaxX)
    }
  }, [])

  const updateProgressFromX = (clientX) => {
    if (!trackRef.current || !knobRef.current || maxX === 0) return
    const rect = trackRef.current.getBoundingClientRect()
    let left = clientX - rect.left - knobRef.current.offsetWidth / 2
    left = Math.max(0, Math.min(maxX, left))
    setProgress(left / maxX)
  }

  const handlePointerDown = (e) => {
    e.preventDefault()
    try { knobRef.current?.setPointerCapture(e.pointerId) } catch {}
    setDragging(true)
  }

  const handlePointerMove = (e) => {
    if (!dragging) return
    updateProgressFromX(e.clientX)
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
    setProgress(prev => (prev < 0.35 ? 0 : 1))
  }

  const revealed = progress >= 0.95

  const handleCalendar = () => {
    const { groom, bride, invitationMessage } = weddingData.couple
    const { venue } = weddingData
    const title = `${groom.firstName} & ${bride.firstName} Wedding`
    const location = `${venue.name}, ${venue.address}`
    const url =
      `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(title)}` +
      `&dates=20251215T123000Z/20251215T180000Z` +
      `&details=${encodeURIComponent(invitationMessage)}` +
      `&location=${encodeURIComponent(location)}&sf=true&output=xml`
    window.open(url, '_blank')
  }

  return (
    <motion.section
      className="mb-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative rounded-[30px] overflow-hidden min-h-[380px]"
        style={{
          background: 'rgba(255, 252, 249, 0.75)',
          border: '1px solid rgba(197, 160, 40, 0.25)',
          boxShadow: '0 15px 35px -12px rgba(183, 110, 121, 0.22)',
        }}
      >
        <div className="px-5 pt-10 pb-24 text-center">
          <p className="font-sans text-[0.72rem] tracking-[4px] uppercase text-ink-soft mb-2">
            Save the Date
          </p>
          <h2 className="font-script text-4xl text-rose-dark leading-none mb-4">
            {weddingData.couple.date}
          </h2>
          <Countdown targetDate={weddingData.couple.dateISO} />
          <button
            onClick={handleCalendar}
            className="mt-4 px-6 py-3 rounded-full font-sans text-[0.9rem] tracking-[1px] text-[#2e1e14] inline-flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: '#d9b8a4',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 6px 14px rgba(183, 110, 121, 0.2)',
            }}
          >
            <CalendarPlus className="w-4 h-4" />
            Add to Google Calendar
          </button>
        </div>

        <div
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center gap-2 p-6 text-center rounded-[30px]"
          style={{
            background: `
              radial-gradient(circle at 30% 25%, rgba(255, 252, 249, 0.9) 0%, transparent 55%),
              linear-gradient(135deg, #f3d5ca 0%, #e8b8ae 100%)
            `,
            clipPath: `inset(0 0 0 ${progress * 100}%)`,
            transition: dragging
              ? 'none'
              : 'clip-path 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease',
            opacity: revealed ? 0 : 1,
            pointerEvents: revealed ? 'none' : 'auto',
          }}
        >
          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Hand className="w-9 h-9 text-rose-dark" />
          </motion.div>
          <p
            onClick={() => setProgress(1)}
            className="font-script text-3xl text-rose-dark leading-none cursor-pointer hover:opacity-80"
          >
            Pull to Reveal
          </p>
          <p className="font-sans text-[0.75rem] tracking-[2px] uppercase text-ink-soft max-w-[240px]">
            Slide the golden handle to unveil the date
          </p>
        </div>

        <div
          ref={trackRef}
          className="absolute left-6 right-6 bottom-8 h-2 z-[7] rounded-md"
          style={{
            background: 'linear-gradient(90deg, #c5a028, #e6c45e, #c5a028)',
            boxShadow: '0 4px 12px rgba(197, 160, 40, 0.35)',
            opacity: revealed ? 0 : 1,
            transition: 'opacity 0.5s ease 0.35s',
            pointerEvents: revealed ? 'none' : 'auto',
          }}
        >
          <div
            ref={knobRef}
            className="absolute top-1/2 w-14 h-14 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
            style={{
              left: 0,
              transform: `translate(${progress * maxX}px, -50%)`,
              background: 'radial-gradient(circle at 32% 30%, #f7e7b0, #c5a028)',
              border: '2px solid #fff7f0',
              boxShadow: '0 6px 18px rgba(197, 160, 40, 0.5), inset 0 2px 6px rgba(255, 255, 255, 0.6)',
              transition: dragging ? 'none' : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
              zIndex: 8,
              color: '#6e2c38',
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={() => setProgress(1)}
          >
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.section>
  )
}