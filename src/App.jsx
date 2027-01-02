
import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import PetalCanvas from './components/PetalCanvas'
import CoverScreen from './components/CoverScreen'
import WelcomeSection from './components/WelcomeSection'
import PullToReveal from './components/PullToReveal'
import WeddingFestivities from './components/WeddingFestivities'
import OurStory from './components/OurStory'
import GrandReception from './components/GrandReception'
import HowToReach from './components/HowToReach'
import ClosingSection from './components/ClosingSection'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if (opened) {
      const timer = setTimeout(() => {
        document.body.classList.remove('cover-locked')
      }, 900)

      return () => clearTimeout(timer)
    } else {
      document.body.classList.add('cover-locked')
    }
  }, [opened])

  const handleOpenInvitation = () => {
    // Start music directly from the guest's tap.
    window.dispatchEvent(
      new Event('wedding-invitation-open')
    )

    setOpened(true)
  }

  return (
    <>
      <PetalCanvas />

      <MusicPlayer />

      <AnimatePresence>
        {!opened && (
          <CoverScreen onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      {opened && (
        <main className="relative z-10 max-w-[720px] mx-auto px-5 pt-8 pb-16">
          <WelcomeSection />

          <PullToReveal />

          <WeddingFestivities />

          <OurStory />

          <GrandReception />

          <HowToReach />

          <ClosingSection />
        </main>
      )}
    </>
  )
}
