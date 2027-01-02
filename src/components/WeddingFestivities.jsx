
import { motion } from 'framer-motion'
import {
  Sparkles,
  Sun,
  Flame,
  Music,
  Heart,
  Calendar,
  Clock,
  MapPin,
} from 'lucide-react'

import { weddingData } from '../data/weddingData'
import SectionReveal from './SectionReveal'

const iconMap = {
  Sparkles,
  Sun,
  Flame,
  Music,
  Heart,
}

const themeStyles = {
  mehendi: {
    border: '#7a9b5e',
    iconColor: '#4f7a2f',
  },
  haldi: {
    border: '#e6c45e',
    iconColor: '#b8962a',
  },
  ghat: {
    border: '#9e5e5a',
    iconColor: '#7a3830',
  },
  mata: {
    border: '#e08a4f',
    iconColor: '#b8632a',
  },
  sangeet: {
    border: '#8b6bb7',
    iconColor: '#5e3d8f',
  },
  wedding: {
    border: '#c5a028',
    iconColor: '#6e2c38',
  },
}

export default function WeddingFestivities() {
  // Group all events belonging to the same date.
  const groupedEvents = weddingData.events.reduce((groups, event) => {
    const dateKey = event.startISO.slice(0, 10)

    if (!groups[dateKey]) {
      groups[dateKey] = {
        date: event.date,
        events: [],
      }
    }

    groups[dateKey].events.push(event)

    return groups
  }, {})

  // Sort dates and events chronologically.
  const dayGroups = Object.entries(groupedEvents)
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([dateKey, group]) => ({
      dateKey,
      ...group,
      events: group.events.sort(
        (a, b) => a.startISO.localeCompare(b.startISO)
      ),
    }))

  return (
    <SectionReveal className="mb-12">
      <h2 className="font-script text-4xl text-rose-dark text-center leading-none mb-2">
        Wedding Festivities
      </h2>

      <p className="font-sans text-[0.8rem] tracking-[3px] uppercase text-ink-soft text-center mb-6">
        Join us in these joyful celebrations
      </p>

      {/* One card for each date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
        {dayGroups.map((day, dayIndex) => {
          const isWeddingDay = day.dateKey === '2027-02-02'

          const dayTheme = isWeddingDay
            ? themeStyles.wedding
            : themeStyles[day.events[0].theme] || themeStyles.wedding

          return (
            <motion.div
              key={day.dateKey}
              className="relative p-5 sm:p-6 rounded-tl-[26px] rounded-br-[26px] rounded-tr-lg rounded-bl-lg"
              style={{
                background: isWeddingDay
                  ? 'linear-gradient(145deg, rgba(255,248,226,0.98), rgba(255,252,249,0.95))'
                  : 'rgba(255,252,249,0.9)',
                borderLeft: `5px solid ${dayTheme.border}`,
                border: isWeddingDay
                  ? `1.5px solid ${dayTheme.border}`
                  : undefined,
                borderLeftWidth: '5px',
                boxShadow: isWeddingDay
                  ? '0 14px 30px rgba(197,160,40,0.2)'
                  : '0 12px 22px rgba(183,110,121,0.12)',
              }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: dayIndex * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -3,
                boxShadow: '0 18px 30px rgba(183,110,121,0.2)',
              }}
            >
              {/* Date heading: displayed only once per card */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center"
                  style={{
                    background: 'rgba(255,245,238,0.9)',
                    border: `1.5px solid ${dayTheme.border}`,
                    color: dayTheme.iconColor,
                  }}
                >
                  <Calendar className="w-5 h-5" />
                </div>

                <div>
                  <p className="font-sans text-[0.68rem] tracking-[2px] uppercase text-ink-soft">
                    {isWeddingDay ? 'The Wedding Day' : 'Celebration Day'}
                  </p>

                  <h3 className="font-script text-2xl sm:text-3xl text-rose-dark leading-tight">
                    {day.date}
                  </h3>
                </div>
              </div>

              <div
                className="h-px w-full mb-3"
                style={{
                  background: `${dayTheme.border}55`,
                }}
              />

              {/* All events for this date use the same layout */}
              <div className="space-y-4">
                {day.events.map((event, eventIndex) => {
                  const Icon = iconMap[event.icon] || Sparkles
                  const eventTheme =
                    themeStyles[event.theme] || themeStyles.wedding

                  return (
                    <div
                      key={event.id}
                      className="flex gap-3"
                    >
                      <div
                        className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center mt-1"
                        style={{
                          background: 'rgba(255,245,238,0.9)',
                          border: `1px solid ${eventTheme.border}`,
                          color: eventTheme.iconColor,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-script text-[1.55rem] text-rose-dark leading-tight">
                          {event.name}
                        </h4>

                        <p className="font-sans text-[0.8rem] text-ink-mid flex items-center gap-2 mt-1">
                          <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                          {event.time}
                        </p>

                        <p className="font-sans text-[0.8rem] text-ink-mid flex items-start gap-2 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                          <span>{event.venue}</span>
                        </p>

                        {event.dress && (
                          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#f5e1d6] font-sans text-[0.72rem] text-[#5f3e32] tracking-wide">
                            Dress code: {event.dress}
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>
    </SectionReveal>
  )
}
