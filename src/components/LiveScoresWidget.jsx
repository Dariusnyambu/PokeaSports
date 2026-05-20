import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { liveScores } from '../data/mockData'
import { LiveBadge } from './UI'

export default function LiveScoresWidget() {
  return (
    <div className="bg-[#121A2B] rounded-2xl border border-white/7 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <LiveBadge />
          <span className="font-heading text-xl text-white tracking-wide">LIVE SCORES</span>
        </div>
        <Link to="/live-scores" className="text-xs text-[#00B7FF] hover:underline">View All</Link>
      </div>
      <div className="divide-y divide-white/5">
        {liveScores.map((match, i) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-between px-4 py-3 hover:bg-white/3 transition-colors group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-[#94A3B8] text-xs mb-1">{match.competition}</p>
              <div className="flex items-center gap-2">
                <span className="text-white text-sm font-semibold truncate">{match.homeTeam}</span>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="font-heading text-xl text-white">{match.homeScore}</span>
                  <span className="text-[#94A3B8] text-xs">-</span>
                  <span className="font-heading text-xl text-white">{match.awayScore}</span>
                </div>
                <span className="text-white text-sm font-semibold truncate">{match.awayTeam}</span>
              </div>
            </div>
            <div className="ml-3 flex-shrink-0">
              {match.status === 'LIVE' ? (
                <span className="flex items-center gap-1 text-xs bg-red-500/20 border border-red-500/40 text-red-400 px-2 py-0.5 rounded-full font-bold">
                  <span className="live-dot w-1.5 h-1.5" />{match.minute}'
                </span>
              ) : (
                <span className="text-xs text-[#94A3B8] bg-white/5 px-2 py-0.5 rounded-full">FT</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
