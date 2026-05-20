import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { TrendingUp, ArrowRight, Bell } from 'lucide-react'

import MainLayout from '../layouts/MainLayout'
import HeroSlider from '../components/HeroSlider'
import NewsCard from '../components/NewsCard'
import LiveScoresWidget from '../components/LiveScoresWidget'
import StandingsTable from '../components/StandingsTable'
import { AdBanner, SectionHeader } from '../components/UI'
import { newsArticles, transferRumors, topScorers, predictions, trendingTags, fixtures } from '../data/mockData'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.45 } }) }

function TransferCard({ rumor, index }) {
  const statusConfig = { hot: { color: '#ff3b30', label: 'HOT' }, warm: { color: '#ff9500', label: 'WARM' }, confirmed: { color: '#A3FF12', label: 'CONFIRMED' } }
  const s = statusConfig[rumor.status]
  return (
    <motion.div variants={fadeUp} custom={index} initial="hidden" animate="visible"
      className="bg-[#121A2B] border border-white/7 rounded-xl p-4 card-glow-hover transition-all">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-bold px-2 py-0.5 rounded-full border" style={{ color: s.color, borderColor: s.color + '50', background: s.color + '15' }}>{s.label}</span>
        <span className="text-xs text-[#94A3B8]">{rumor.fee}</span>
      </div>
      <h4 className="text-white font-bold text-base mb-1">{rumor.player}</h4>
      <div className="flex items-center gap-2 text-sm text-[#94A3B8] mb-3">
        <span>{rumor.from}</span>
        <ArrowRight size={14} className="text-[#A3FF12]" />
        <span className="text-white font-medium">{rumor.to}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-white/10 rounded-full h-1.5">
          <div className="h-1.5 rounded-full transition-all" style={{ width: `${rumor.likelihood}%`, background: s.color }} />
        </div>
        <span className="text-xs font-bold" style={{ color: s.color }}>{rumor.likelihood}%</span>
      </div>
    </motion.div>
  )
}

function PredictionCard({ pred, index }) {
  return (
    <motion.div variants={fadeUp} custom={index} initial="hidden" animate="visible"
      className="bg-[#121A2B] border border-white/7 rounded-xl p-4 card-glow-hover">
      {pred.isFinal && (
        <div className="flex items-center gap-1 mb-2"><span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full font-bold">FINAL PICK</span></div>
      )}
      <div className="flex items-center justify-between mb-4">
        <span className="text-white font-bold text-sm">{pred.homeTeam}</span>
        <div className="text-center">
          <span className="text-[#94A3B8] text-xs block">vs</span>
          <span className="text-[#94A3B8] text-xs">{pred.date}</span>
        </div>
        <span className="text-white font-bold text-sm">{pred.awayTeam}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3 text-xs text-center">
        {[['1', pred.homeWin], ['X', pred.draw], ['2', pred.awayWin]].map(([label, val]) => (
          <div key={label} className="bg-white/5 rounded-lg py-2">
            <div className="text-[#94A3B8] mb-1">{label}</div>
            <div className="text-white font-bold">{val}%</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[#A3FF12] text-xs font-bold">{pred.prediction}</span>
        <span className="text-xs text-[#94A3B8]">Confidence: <span className="text-white font-semibold">{pred.confidence}%</span></span>
      </div>
    </motion.div>
  )
}

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [subbed, setSubbed] = useState(false)

  return (
    <MainLayout>
      <Helmet>
        <title>PokeaSports – Africa's #1 Football News Platform</title>
        <meta name="description" content="Latest football news, transfer rumors, live scores, EPL standings and predictions. Africa's premier football media platform." />
        <meta property="og:title" content="PokeaSports – Africa's #1 Football News" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
        {/* Ad Banner */}
        <AdBanner size="leaderboard" />

        {/* Hero + Sidebar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2"><HeroSlider /></div>
          <div className="space-y-4">
            <LiveScoresWidget />
            {/* Trending tags */}
            <div className="bg-[#121A2B] rounded-2xl border border-white/7 p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={16} className="text-[#A3FF12]" />
                <span className="font-heading text-lg text-white tracking-wide">TRENDING</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map(tag => (
                  <Link key={tag} to={`/search?q=${tag.replace('#','')}`}
                    className="text-xs bg-white/5 border border-white/10 text-[#94A3B8] px-3 py-1.5 rounded-full hover:border-[#A3FF12]/50 hover:text-[#A3FF12] transition-all">
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trending Stories */}
        <section>
          <SectionHeader title="TRENDING STORIES" subtitle="What football fans are reading right now" viewAllPath="/search" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {newsArticles.slice(0, 4).map((a, i) => <NewsCard key={a.id} article={a} variant="featured" index={i} />)}
          </div>
        </section>

        {/* Ad */}
        <AdBanner size="leaderboard" />

        {/* Transfers + Standings */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <SectionHeader title="TRANSFER RUMOURS" subtitle="Latest market movements" accent="#ff9500" viewAllPath="/transfers" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {transferRumors.slice(0, 4).map((r, i) => <TransferCard key={r.id} rumor={r} index={i} />)}
            </div>
          </div>
          <div className="lg:col-span-2">
            <SectionHeader title="EPL TABLE" subtitle="2023/24 Season" accent="#8b5cf6" viewAllPath="/standings" />
            <StandingsTable limit={8} />
          </div>
        </div>

        {/* More News */}
        <section>
          <SectionHeader title="LATEST NEWS" subtitle="Stay up to date with world football" viewAllPath="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newsArticles.slice(0, 8).map((a, i) => <NewsCard key={a.id} article={a} variant="default" index={i} />)}
          </div>
        </section>

        {/* Top Scorers */}
        <section>
          <SectionHeader title="TOP SCORERS" subtitle="Premier League 2023/24" accent="#00B7FF" />
          <div className="bg-[#121A2B] rounded-2xl border border-white/7 overflow-hidden">
            {topScorers.map((scorer, i) => (
              <motion.div key={scorer.rank} variants={fadeUp} custom={i} initial="hidden" animate="visible"
                className="flex items-center gap-4 px-5 py-3.5 border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${i < 3 ? 'bg-[#A3FF12] text-[#0B1220]' : 'bg-white/10 text-[#94A3B8]'}`}>{scorer.rank}</span>
                <span className="text-lg">{scorer.nationality}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{scorer.name}</p>
                  <p className="text-[#94A3B8] text-xs">{scorer.team}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-xl font-heading">{scorer.goals}</p>
                  <p className="text-[#94A3B8] text-xs">{scorer.assists} ast</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Predictions */}
        <section>
          <SectionHeader title="MATCH PREDICTIONS" subtitle="AI-powered betting insights" accent="#A3FF12" viewAllPath="/predictions" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {predictions.map((p, i) => <PredictionCard key={p.id} pred={p} index={i} />)}
          </div>
        </section>

        {/* Ad */}
        <AdBanner size="leaderboard" />

        {/* Newsletter */}
        <section className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0d1f10 0%, #0B1220 50%, #0d1525 100%)' }} />
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #A3FF12 0%, transparent 50%), radial-gradient(circle at 80% 50%, #00B7FF 0%, transparent 50%)' }} />
          <div className="relative px-6 py-12 text-center max-w-xl mx-auto">
            <Bell className="text-[#A3FF12] mx-auto mb-3" size={32} />
            <h3 className="font-heading text-4xl text-white mb-2 tracking-wide">NEVER MISS A STORY</h3>
            <p className="text-[#94A3B8] text-sm mb-6">Get the latest football news, transfers and match previews delivered straight to your inbox.</p>
            {subbed ? (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-[#A3FF12] font-bold text-lg">
                ✓ You're subscribed! Welcome to PokeaSports.
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubbed(true) }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address"
                  className="flex-1 bg-white/10 border border-white/20 text-white placeholder-[#94A3B8] rounded-xl px-4 py-3 text-sm input-glow" required />
                <button type="submit" className="bg-[#A3FF12] text-[#0B1220] px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#8EE010] transition-colors whitespace-nowrap">
                  Subscribe Free
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
