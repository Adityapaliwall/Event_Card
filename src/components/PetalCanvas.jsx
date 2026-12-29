import { useEffect, useRef } from 'react'

export default function PetalCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width, height, petals = [], raf

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    resize()

    class Petal {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height - height * 0.2
        this.size = Math.random() * 10 + 6
        this.speedY = Math.random() * 1.8 + 1.2
        this.speedX = Math.random() * 1.2 - 0.6
        this.rotation = Math.random() * Math.PI * 2
        this.rotSpeed = Math.random() * 0.02 - 0.01
        this.color = `rgba(235, 190, 185, ${Math.random() * 0.4 + 0.2})`
        this.shape = Math.random() > 0.5 ? 0 : 1
      }
      update() {
        this.y += this.speedY
        this.x += this.speedX
        this.rotation += this.rotSpeed
        if (this.y > height + 40) { this.y = -20; this.x = Math.random() * width }
        if (this.x > width + 30) this.x = -20
        if (this.x < -30) this.x = width + 20
      }
      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.beginPath()
        if (this.shape === 0) {
          ctx.ellipse(0, 0, this.size * 0.6, this.size * 0.9, 0, 0, Math.PI * 2)
          ctx.fillStyle = this.color
        } else {
          ctx.ellipse(0, 0, this.size * 0.7, this.size * 0.5, 0, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(245, 200, 190, ${Math.random() * 0.3 + 0.1})`
        }
        ctx.fill()
        ctx.restore()
      }
    }

    const init = () => {
      petals = []
      const count = Math.min(60, Math.floor(window.innerWidth / 18))
      for (let i = 0; i < count; i++) petals.push(new Petal())
    }
    init()

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      petals.forEach(p => { p.update(); p.draw() })
      raf = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => { resize(); init() }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      id="petal-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}