// ═══════════════════════════════
// TRANSFERS PAGE
// ═══════════════════════════════
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import NewsCard from '../components/NewsCard'
import { AdBanner, SectionHeader } from '../components/UI'
import { newsArticles, transferRumors } from '../data/mockData'

const statusConfig = { hot: { color: '#ff3b30', label: 'HOT' }, warm: { color: '#ff9500', label: 'WARM' }, confirmed: { color: '#A3FF12', label: 'CONFIRMED' } }

export function TransfersPage() {
  const transferNews = newsArticles.filter(a => a.category === 'Transfers')

  return (
    <MainLayout>
      <Helmet>
        <title>Transfer News – PokeaSports</title>
        <meta name="description" content="Latest football transfer news, rumors and confirmed deals." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-10 bg-orange-500 rounded-full" />
            <h1 className="font-heading text-5xl text-white tracking-wide">TRANSFER NEWS</h1>
          </div>
          <p className="text-[#94A3B8] text-sm ml-4">Live transfer rumours, confirmed deals and market updates</p>
        </div>

        <AdBanner />

        {/* Rumour tracker */}
        <section>
          <SectionHeader title="RUMOUR TRACKER" accent="#ff9500" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {transferRumors.map((r, i) => {
              const s = statusConfig[r.status]
              return (
                <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="bg-[#121A2B] border border-white/7 rounded-xl p-5 card-glow-hover transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full border" style={{ color: s.color, borderColor: s.color + '50', background: s.color + '15' }}>{s.label}</span>
                    <span className="text-sm text-white font-bold">{r.fee}</span>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">{r.player}</h4>
                  <div className="flex items-center gap-2 text-sm text-[#94A3B8] mb-4">
                    <span>{r.from}</span>
                    <ArrowRight size={14} className="text-[#A3FF12]" />
                    <span className="text-white font-semibold">{r.to}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white/10 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: `${r.likelihood}%`, background: s.color }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: s.color }}>{r.likelihood}%</span>
                  </div>
                  <p className="text-[#94A3B8] text-xs mt-2">Transfer likelihood</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section>
          <SectionHeader title="TRANSFER STORIES" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(transferNews.length ? transferNews : newsArticles.slice(0, 6)).map((a, i) => (
              <NewsCard key={a.id} article={a} variant="featured" index={i} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  )
}

// ═══════════════════════════════
// LIVE SCORES PAGE
// ═══════════════════════════════
import { liveScores } from '../data/mockData'
import { LiveBadge } from '../components/UI'

export function LiveScoresPage() {
  return (
    <MainLayout>
      <Helmet>
        <title>Live Scores – PokeaSports</title>
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <LiveBadge />
          <h1 className="font-heading text-4xl text-white tracking-wide">LIVE SCORES</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveScores.map((match, i) => (
            <motion.div key={match.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              className="bg-[#121A2B] border border-white/7 rounded-2xl p-5 card-glow-hover">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-[#94A3B8]">{match.competition}</span>
                {match.status === 'LIVE' ? (
                  <span className="flex items-center gap-1 text-xs bg-red-500/20 border border-red-500/40 text-red-400 px-2.5 py-1 rounded-full font-bold">
                    <span className="live-dot w-1.5 h-1.5" />{match.minute}'
                  </span>
                ) : (
                  <span className="text-xs bg-white/10 text-[#94A3B8] px-2.5 py-1 rounded-full">Full Time</span>
                )}
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-white font-bold text-base flex-1 text-center">{match.homeTeam}</span>
                <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl">
                  <span className="font-heading text-3xl text-white">{match.homeScore}</span>
                  <span className="text-[#94A3B8] text-sm">:</span>
                  <span className="font-heading text-3xl text-white">{match.awayScore}</span>
                </div>
                <span className="text-white font-bold text-base flex-1 text-center">{match.awayTeam}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

// ═══════════════════════════════
// FIXTURES PAGE
// ═══════════════════════════════
import { fixtures as fixturesData } from '../data/mockData'
import { Calendar } from 'lucide-react'

export function FixturesPage() {
  return (
    <MainLayout>
      <Helmet><title>Fixtures – PokeaSports</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar size={24} className="text-[#A3FF12]" />
          <h1 className="font-heading text-4xl text-white tracking-wide">UPCOMING FIXTURES</h1>
        </div>
        <div className="space-y-3">
          {fixturesData.map((match, i) => (
            <motion.div key={match.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-[#121A2B] border border-white/7 rounded-xl p-4 card-glow-hover flex flex-col sm:flex-row items-center gap-4">
              <div className="text-center sm:w-28">
                <p className="text-[#A3FF12] text-sm font-bold">{match.date}</p>
                <p className="text-white font-heading text-2xl">{match.time}</p>
              </div>
              <div className="flex-1 flex items-center justify-center gap-4">
                <span className="text-white font-bold text-base text-right flex-1">{match.homeTeam}</span>
                <span className="text-[#94A3B8] text-sm font-bold px-3 py-1 bg-white/5 rounded">VS</span>
                <span className="text-white font-bold text-base flex-1">{match.awayTeam}</span>
              </div>
              <div className="text-center sm:w-36">
                <p className="text-[#94A3B8] text-xs">{match.competition}</p>
                <p className="text-[#94A3B8] text-xs">{match.venue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

// ═══════════════════════════════
// STANDINGS PAGE
// ═══════════════════════════════
import { eplStandings } from '../data/mockData'

const formColor = { W: 'bg-green-500', D: 'bg-yellow-500', L: 'bg-red-500' }

export function StandingsPage() {
  return (
    <MainLayout>
      <Helmet><title>EPL Standings – PokeaSports</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-10 bg-purple-500 rounded-full" />
          <h1 className="font-heading text-4xl text-white tracking-wide">EPL STANDINGS</h1>
        </div>
        <div className="bg-[#121A2B] rounded-2xl border border-white/7 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[#94A3B8] text-xs">
                  <th className="text-left px-4 py-3">#</th>
                  <th className="text-left px-3 py-3">Team</th>
                  <th className="text-center px-2 py-3">P</th>
                  <th className="text-center px-2 py-3">W</th>
                  <th className="text-center px-2 py-3">D</th>
                  <th className="text-center px-2 py-3">L</th>
                  <th className="text-center px-2 py-3">GF</th>
                  <th className="text-center px-2 py-3">GA</th>
                  <th className="text-center px-2 py-3">GD</th>
                  <th className="text-center px-2 py-3 font-bold text-white">Pts</th>
                  <th className="text-center px-4 py-3 hidden md:table-cell">Form</th>
                </tr>
              </thead>
              <tbody>
                {eplStandings.map((row, i) => (
                  <tr key={row.pos} className={`border-b border-white/5 hover:bg-white/3 transition-colors table-row-stripe ${row.pos <= 4 ? 'border-l-2 border-l-[#00B7FF]' : row.pos >= 18 ? 'border-l-2 border-l-red-500' : ''}`}>
                    <td className="px-4 py-3 text-[#94A3B8] font-medium">{row.pos}</td>
                    <td className="px-3 py-3 text-white font-semibold">{row.team}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.played}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.won}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.drawn}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.lost}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.gf}</td>
                    <td className="px-2 py-3 text-[#94A3B8] text-center">{row.ga}</td>
                    <td className="px-2 py-3 text-center font-semibold" style={{ color: row.gd >= 0 ? '#A3FF12' : '#f87171' }}>{row.gd > 0 ? `+${row.gd}` : row.gd}</td>
                    <td className="px-2 py-3 text-white font-bold text-center text-base">{row.points}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex gap-1 justify-center">
                        {row.form.map((f, j) => <span key={j} className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold ${formColor[f]}`}>{f}</span>)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

// ═══════════════════════════════
// PREDICTIONS PAGE
// ═══════════════════════════════
import { predictions as predsData } from '../data/mockData'

export function PredictionsPage() {
  return (
    <MainLayout>
      <Helmet><title>Match Predictions – PokeaSports</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-10 bg-[#A3FF12] rounded-full" />
          <h1 className="font-heading text-4xl text-white tracking-wide">MATCH PREDICTIONS</h1>
        </div>
        <p className="text-[#94A3B8] text-sm mb-8 ml-4">AI-powered match analysis and betting insights. For entertainment purposes only.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {predsData.map((pred, i) => (
            <motion.div key={pred.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.09 }}
              className="bg-[#121A2B] border border-white/7 rounded-2xl p-5 card-glow-hover">
              {pred.isFinal && <span className="inline-block text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full font-bold mb-3">✓ FINAL PICK</span>}
              <div className="flex items-center justify-between mb-5">
                <span className="text-white font-bold text-base">{pred.homeTeam}</span>
                <span className="text-[#94A3B8] text-xs">{pred.date}</span>
                <span className="text-white font-bold text-base">{pred.awayTeam}</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[['1 – Home', pred.homeWin], ['X – Draw', pred.draw], ['2 – Away', pred.awayWin]].map(([label, val]) => (
                  <div key={label} className="bg-white/5 border border-white/10 rounded-xl py-3 text-center">
                    <div className="text-[#94A3B8] text-xs mb-1">{label}</div>
                    <div className="text-white font-bold text-xl font-heading">{val}%</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between bg-[#A3FF12]/10 border border-[#A3FF12]/20 rounded-xl px-4 py-2.5">
                <div>
                  <p className="text-[#94A3B8] text-xs">Prediction</p>
                  <p className="text-[#A3FF12] font-bold text-sm">{pred.prediction}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#94A3B8] text-xs">Confidence</p>
                  <p className="text-white font-bold text-xl font-heading">{pred.confidence}%</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

// ═══════════════════════════════
// SEARCH PAGE
// ═══════════════════════════════
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState([])

  useEffect(() => {
    if (query) {
      const q = query.toLowerCase()
      setResults(newsArticles.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.tags?.some(t => t.toLowerCase().includes(q))
      ))
    } else {
      setResults(newsArticles)
    }
  }, [query])

  return (
    <MainLayout>
      <Helmet><title>{query ? `Search: "${query}"` : 'All News'} – PokeaSports</title></Helmet>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="font-heading text-4xl text-white mb-1 tracking-wide">
            {query ? <>RESULTS FOR: <span className="text-[#A3FF12]">"{query}"</span></> : 'ALL STORIES'}
          </h1>
          <p className="text-[#94A3B8] text-sm">{results.length} article{results.length !== 1 ? 's' : ''} found</p>
        </div>
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {results.map((a, i) => <NewsCard key={a.id} article={a} variant="featured" index={i} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search size={48} className="text-[#94A3B8] mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">No results found</h3>
            <p className="text-[#94A3B8]">Try different keywords or browse our categories.</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
