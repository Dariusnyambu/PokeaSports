import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'EPL', path: '/standings' },
  { label: 'Transfers', path: '/transfers' },
  { label: 'Live', path: '/live-scores' },
  { label: 'Fixtures', path: '/fixtures' },
  { label: 'Standings', path: '/standings' },
  { label: 'Predictions', path: '/predictions' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  return (
    <>
      {/* Breaking news ticker */}
      <div className="bg-[#A3FF12] text-[#0B1220] text-xs font-semibold py-1.5 overflow-hidden">
        <div className="flex items-center gap-2 px-4">
          <span className="flex items-center gap-1 bg-[#0B1220] text-[#A3FF12] px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">
            <Zap size={10} />BREAKING
          </span>
          <div className="ticker-wrap flex-1">
            <span className="inline-block animate-ticker whitespace-nowrap">
              Chelsea target Xabi Alonso &nbsp;●&nbsp; Arsenal in striker talks &nbsp;●&nbsp; Haaland breaks Premier League record &nbsp;●&nbsp; Real Madrid eye African wonderkid &nbsp;●&nbsp; Man United crisis deepens &nbsp;●&nbsp; AFCON 2025 squads announced &nbsp;●&nbsp; Liverpool summer rebuild underway &nbsp;●&nbsp;
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-2xl' : 'bg-[#0B1220]'} border-b border-white/5`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-[#A3FF12] rounded-lg flex items-center justify-center">
                <span className="text-[#0B1220] font-heading text-sm font-bold">PS</span>
              </div>
              <span className="font-heading text-2xl tracking-wider text-white">
                POKEA<span className="text-[#A3FF12]">SPORTS</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path + link.label}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap
                    ${location.pathname === link.path
                      ? 'text-[#A3FF12] bg-[#A3FF12]/10'
                      : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                    }
                    ${link.label === 'Live' ? 'relative' : ''}
                  `}
                >
                  {link.label === 'Live' && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  )}
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                <Search size={18} />
              </button>
              <Link
                to="/live-scores"
                className="hidden sm:flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 text-red-400 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-red-500/30 transition-all"
              >
                <span className="live-dot w-1.5 h-1.5" />
                LIVE
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 text-[#94A3B8] hover:text-white rounded-lg transition-all"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pb-3"
              >
                <form onSubmit={handleSearch} className="flex gap-2">
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search football news, transfers, teams..."
                    className="flex-1 bg-white/5 border border-white/10 text-white placeholder-[#94A3B8] rounded-lg px-4 py-2.5 text-sm input-glow"
                  />
                  <button
                    type="submit"
                    className="bg-[#A3FF12] text-[#0B1220] px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-[#8EE010] transition-colors"
                  >
                    Search
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/5 bg-[#0B1220]"
            >
              <div className="px-4 py-3 grid grid-cols-2 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path + link.label}
                    to={link.path}
                    className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-all
                      ${location.pathname === link.path
                        ? 'text-[#A3FF12] bg-[#A3FF12]/10'
                        : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
