
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarPlus,
  ChevronRight,
  Hand,
  Sparkles,
} from 'lucide-react'

import Countdown from './Countdown'
import { weddingData } from '../data/weddingData'

export default function PullToReveal() {
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [maxX, setMaxX] = useState(0)

  const trackRef = useRef(null)
  const knobRef = useRef(null)
  const progressRef = useRef(0)

  const dragStart = useRef({
    x: 0,
    progress: 0,
  })

  const revealed = progress >= 0.99

  const updateProgress = useCallback((value) => {
    const next = Math.max(0, Math.min(1, value))

    progressRef.current = next
    setProgress(next)
  }, [])

  // Measure slider width responsively.
  useEffect(() => {
    const track = trackRef.current
    const knob = knobRef.current

    if (!track || !knob) return

    const measure = () => {
      setMaxX(
        Math.max(0, track.clientWidth - knob.offsetWidth)
      )
    }

    measure()

    const observer = new ResizeObserver(measure)

    observer.observe(track)
    observer.observe(knob)

    return () => observer.disconnect()
  }, [])

  // Start dragging anywhere on the invitation cover.
  const handlePointerDown = (event) => {
    if (revealed) return

    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }

    event.preventDefault()

    dragStart.current = {
      x: event.clientX,
      progress: progressRef.current,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  // Move the cover with the finger or mouse.
  const handlePointerMove = (event) => {
    if (!dragging || maxX <= 0) return

    const distance =
      event.clientX - dragStart.current.x

    updateProgress(
      dragStart.current.progress + distance / maxX
    )
  }

  // Finish the drag.
  const handlePointerUp = (event) => {
    if (!dragging) return

    const distance = Math.abs(
      event.clientX - dragStart.current.x
    )

    setDragging(false)

    if (distance < 8) {
      updateProgress(1)
    } else {
      updateProgress(
        progressRef.current >= 0.4 ? 1 : 0
      )
    }

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  // Cancelled gestures should not accidentally open the invitation.
  const handlePointerCancel = (event) => {
    if (!dragging) return

    setDragging(false)
    updateProgress(0)

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  // Keyboard accessibility.
  const handleKeyDown = (event) => {
    if (revealed) return

    if (
      event.key === 'ArrowRight' ||
      event.key === 'End'
    ) {
      event.preventDefault()

      updateProgress(
        event.key === 'End'
          ? 1
          : Math.min(1, progressRef.current + 0.1)
      )
    } else if (
      event.key === 'ArrowLeft' ||
      event.key === 'Home'
    ) {
      event.preventDefault()

      updateProgress(
        event.key === 'Home'
          ? 0
          : Math.max(0, progressRef.current - 0.1)
      )
    } else if (
      event.key === 'Enter' ||
      event.key === ' '
    ) {
      event.preventDefault()
      updateProgress(1)
    }
  }

  // Add only the main wedding event to Google Calendar.
  const handleCalendar = () => {
    const {
      groom,
      bride,
      invitationMessage,
      dateISO,
    } = weddingData.couple

    const { venue } = weddingData

    const start = new Date(dateISO)

    const end = new Date(
      start.getTime() + 3 * 60 * 60 * 1000
    )

    const formatDate = (date) =>
      date
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}/, '')

    const title =
      `शुभ विवाह - ${groom.firstName} एवं ${bride.firstName}`

    const location =
      `${venue.name}, ${venue.address}`

    const details =
      `${invitationMessage}\n\nसमय: सायं 7:30 बजे से 10:30 बजे तक।`

    const url =
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      `&text=${encodeURIComponent(title)}` +
      `&dates=${formatDate(start)}/${formatDate(end)}` +
      `&details=${encodeURIComponent(details)}` +
      `&location=${encodeURIComponent(location)}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.section
      className="mb-12"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative rounded-[30px] overflow-hidden min-h-[380px]"
        style={{
          background: 'rgba(255, 252, 249, 0.8)',
          border: '1px solid rgba(197, 160, 40, 0.3)',
          boxShadow:
            '0 15px 35px -12px rgba(183, 110, 121, 0.22)',
        }}
      >
        {/* Wedding date and countdown */}
        <div className="px-5 pt-10 pb-24 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#c5a028]" />

            <p className="font-sans text-[0.72rem] tracking-[4px] uppercase text-ink-soft">
              Save the Date
            </p>

            <Sparkles className="w-4 h-4 text-[#c5a028]" />
          </div>

          <h2 className="font-script text-4xl text-rose-dark leading-none mb-4">
            {weddingData.couple.date}
          </h2>

          <Countdown
            targetDate={weddingData.couple.dateISO}
          />

          <button
            type="button"
            onClick={handleCalendar}
            className="mt-5 px-6 py-3 rounded-full font-sans text-sm tracking-wide text-[#2e1e14] inline-flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.97]"
            style={{
              background:
                'linear-gradient(135deg, #ead5b0, #d9b8a4)',
              border: '1px solid rgba(255,255,255,0.7)',
              boxShadow:
                '0 6px 14px rgba(183,110,121,0.2)',
            }}
          >
            <CalendarPlus className="w-4 h-4" />
            Add Wedding to Google Calendar
          </button>
        </div>

        {/* Frosted glass invitation cover */}
        <div
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center gap-3 p-6 text-center rounded-[30px]"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{
            background: `
              linear-gradient(
                135deg,
                rgba(245, 222, 210, 0.82) 0%,
                rgba(232, 184, 174, 0.78) 100%
              )
            `,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            clipPath: `inset(0 0 0 ${progress * 100}%)`,
            transition: dragging
              ? 'none'
              : 'clip-path 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: revealed ? 'none' : 'auto',
            touchAction: 'pan-y',
            cursor: dragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            WebkitUserSelect: 'none',
          }}
        >
          <motion.div
            animate={{
              x: [0, 9, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 1.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Hand className="w-10 h-10 text-rose-dark" />
          </motion.div>

          <h3 className="font-script text-4xl text-rose-dark leading-tight">
            शुभ विवाह
          </h3>

          <p className="font-sans text-sm tracking-wide text-rose-dark">
            एक नई शुरुआत, आपके आशीर्वाद के साथ
          </p>

          <p className="font-sans text-[0.68rem] tracking-[2px] uppercase text-ink-soft mt-1">
            Swipe anywhere to reveal
          </p>
        </div>

        {/* Decorative golden slider track */}
        <div
          ref={trackRef}
          className="absolute left-6 right-6 bottom-9 h-2 z-[7] rounded-full"
          style={{
            background:
              'linear-gradient(90deg, #b58b22, #f2d77d, #b58b22)',
            boxShadow:
              '0 4px 12px rgba(197,160,40,0.3)',
            opacity: revealed ? 0 : 1,
            transition: 'opacity 0.4s ease',
            pointerEvents: 'none',
          }}
        >
          <div
            ref={knobRef}
            role="slider"
            tabIndex={revealed ? -1 : 0}
            aria-label="Slide to reveal wedding invitation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuetext={
              revealed
                ? 'Invitation revealed'
                : 'Slide to reveal'
            }
            className="absolute top-1/2 w-14 h-14 rounded-full flex items-center justify-center select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a77b19]"
            style={{
              left: 0,
              transform:
                `translate(${progress * maxX}px, -50%)`,
              background:
                'radial-gradient(circle at 32% 30%, #fff0bd, #c5a028)',
              border: '2px solid #fffaf0',
              boxShadow:
                '0 6px 18px rgba(197,160,40,0.5), inset 0 2px 6px rgba(255,255,255,0.7)',
              transition: dragging
                ? 'none'
                : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
              color: '#6e2c38',
              zIndex: 8,
            }}
            onKeyDown={handleKeyDown}
          >
            <ChevronRight className="w-6 h-6" />
          </div>
        </div>

        {/* Tap alternative */}
        {!revealed && (
          <button
            type="button"
            onClick={() => updateProgress(1)}
            className="absolute bottom-1 left-1/2 -translate-x-1/2 z-[8] text-[10px] tracking-widest uppercase text-rose-dark/70 hover:text-rose-dark"
          >
            Tap to reveal
          </button>
        )}
      </div>
    </motion.section>
  )
}
