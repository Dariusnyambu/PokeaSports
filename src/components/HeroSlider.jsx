import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import { heroSlides } from '../data/mockData'

const categoryColors = {
  Transfers: 'bg-orange-500/90 text-white',
  'Premier League': 'bg-purple-500/90 text-white',
  Africa: 'bg-green-500/90 text-white',
  News: 'bg-blue-500/90 text-white',
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(c => (c + 1) % heroSlides.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent(c => (c - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  const slide = heroSlides[current]

  const variants = {
    enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.5 } }),
  }

  return (
    <div className="relative h-[55vw] min-h-[300px] max-h-[580px] overflow-hidden rounded-2xl">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={current === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/80 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute bottom-0 left-0 p-6 md:p-10 max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-[#A3FF12]" />
              <span className="text-[#A3FF12] text-xs font-bold uppercase tracking-widest">{slide.subtitle}</span>
            </div>
            <span className={`inline-block text-xs px-3 py-1 rounded-full font-semibold mb-3 ${categoryColors[slide.category] || 'bg-[#A3FF12]/90 text-[#0B1220]'}`}>
              {slide.category}
            </span>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-white leading-none tracking-wide mb-4">
              {slide.title}
            </h1>
            <Link
              to={`/news/${slide.slug}`}
              className="inline-flex items-center gap-2 bg-[#A3FF12] text-[#0B1220] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-white transition-colors"
            >
              Read Full Story →
            </Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 right-6 flex gap-2 z-10">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-[#A3FF12]' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>
    </div>
  )
}
