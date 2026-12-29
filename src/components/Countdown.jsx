import { useEffect, useState } from 'react'

export default function Countdown({ targetDate }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const target = new Date(targetDate).getTime()
    const update = () => {
      const distance = target - Date.now()
      if (distance <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTime({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
      })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const items = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-3 my-3">
      {items.map(item => (
        <div
          key={item.label}
          className="min-w-[68px] px-3 py-3 rounded-[18px] text-center"
          style={{
            background: 'rgba(255, 245, 238, 0.85)',
            border: '1px solid rgba(197, 160, 40, 0.25)',
            boxShadow: '0 8px 14px rgba(183, 110, 121, 0.1)',
          }}
        >
          <div className="text-3xl font-semibold text-rose leading-none">
            {String(item.value).padStart(2, '0')}
          </div>
          <div className="font-sans text-[0.65rem] uppercase tracking-[2px] text-ink-soft mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}