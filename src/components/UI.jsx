import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-10 h-10 bg-[#A3FF12] text-[#0B1220] rounded-full shadow-lg flex items-center justify-center hover:bg-[#8EE010] transition-colors glow-lime"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export function AdBanner({ className = '', size = 'leaderboard' }) {
  const sizes = {
    leaderboard: 'h-16 md:h-20',
    rectangle: 'h-40',
    sidebar: 'h-64',
  }
  return (
    <div className={`${sizes[size]} ${className} bg-[#121A2B] border border-white/5 rounded-xl flex items-center justify-center text-[#94A3B8] text-xs font-medium overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent" />
      <span className="opacity-40">Advertisement</span>
    </div>
  )
}

export function SectionHeader({ title, subtitle, accent = '#A3FF12', viewAllPath }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-1 h-8 rounded-full" style={{ background: accent }} />
          <h2 className="font-heading text-3xl text-white tracking-wide">{title}</h2>
        </div>
        {subtitle && <p className="text-[#94A3B8] text-sm ml-4">{subtitle}</p>}
      </div>
      {viewAllPath && (
        <a href={viewAllPath} className="text-sm font-medium transition-colors hover:underline" style={{ color: accent }}>
          View All →
        </a>
      )}
    </div>
  )
}

export function LiveBadge() {
  return (
    <span className="flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-bold px-2.5 py-1 rounded-full">
      <span className="live-dot w-1.5 h-1.5" />LIVE
    </span>
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden bg-[#121A2B] border border-white/5">
      <div className="skeleton h-44 w-full" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    </div>
  )
}
