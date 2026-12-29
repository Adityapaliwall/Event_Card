import { useEffect, useRef, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { weddingData } from '../data/weddingData'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    const audio = new Audio(weddingData.audio.url)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.75
    audioRef.current = audio

    const onError = () => setError(true)
    const onPause = () => setPlaying(false)
    const onPlay = () => setPlaying(true)
    audio.addEventListener('error', onError)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('play', onPlay)

    return () => {
      audio.pause()
      audio.removeEventListener('error', onError)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('play', onPlay)
    }
  }, [])

  const triggerToast = () => {
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setShowToast(false), 4000)
  }

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (error) { triggerToast(); return }
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => triggerToast())
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <motion.button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-[99] w-14 h-14 rounded-full flex items-center justify-center text-[#2e1e14] cursor-pointer"
        style={{
          background: playing ? '#c9a48e' : '#d9b8a4',
          border: '2px solid #fff1e6',
          boxShadow: playing
            ? '0 12px 32px rgba(183, 110, 121, 0.7)'
            : '0 12px 22px rgba(183, 110, 121, 0.4)',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        <motion.div
          animate={playing ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.8, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
        >
          {playing ? <Pause className="w-6 h-6" /> : <Music className="w-6 h-6" />}
        </motion.div>
        {playing && (
          <div className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 flex gap-[3px] items-end h-3.5">
            {[0, 0.15, 0.3, 0.45].map((d, i) => (
              <motion.span
                key={i}
                className="w-[3px] bg-rose rounded-sm"
                animate={{ height: [4, 14, 4] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: d, ease: 'easeInOut' }}
              />
            ))}
          </div>
        )}
      </motion.button>

      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed bottom-[100px] right-6 z-[100] px-5 py-3.5 rounded-full bg-ink text-blush-light font-sans text-[0.82rem] max-w-[260px] pointer-events-none"
            style={{ boxShadow: '0 12px 26px rgba(0, 0, 0, 0.25)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            {error
              ? 'Music file not found. Add "wedding-music.mp3" to public/music/.'
              : 'Tap the button again to start the music.'}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}