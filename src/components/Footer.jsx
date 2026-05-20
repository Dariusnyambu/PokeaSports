import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, Twitter, Phone, Mail, MapPin, Zap } from 'lucide-react'

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-[#080E1A] border-t border-white/5 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#A3FF12] rounded-lg flex items-center justify-center">
                <span className="text-[#0B1220] font-heading text-sm font-bold">PS</span>
              </div>
              <span className="font-heading text-2xl tracking-wider text-white">POKEA<span className="text-[#A3FF12]">SPORTS</span></span>
            </div>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">Africa's #1 football news platform. Delivering the latest transfer news, live scores, fixtures and football culture.</p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#', color: 'hover:text-blue-400' },
                { icon: Instagram, href: '#', color: 'hover:text-pink-400' },
                { icon: () => <TikTokIcon />, href: '#', color: 'hover:text-white' },
                { icon: Twitter, href: '#', color: 'hover:text-sky-400' },
                { icon: Youtube, href: '#', color: 'hover:text-red-400' },
              ].map(({ icon: Icon, href, color }, i) => (
                <a key={i} href={href} className={`w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-[#94A3B8] ${color} transition-all hover:border-white/20`}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'Transfer News', path: '/transfers' },
                { label: 'Live Scores', path: '/live-scores' },
                { label: 'Fixtures', path: '/fixtures' },
                { label: 'EPL Standings', path: '/standings' },
                { label: 'Predictions', path: '/predictions' },
                { label: 'Contact Us', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-[#94A3B8] text-sm hover:text-[#A3FF12] transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#A3FF12] rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Competitions */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 tracking-wide">COMPETITIONS</h4>
            <ul className="space-y-2">
              {['Premier League', 'La Liga', 'Champions League', 'Serie A', 'Bundesliga', 'Ligue 1', 'AFCON', 'World Cup 2026'].map(item => (
                <li key={item}>
                  <a href="#" className="text-[#94A3B8] text-sm hover:text-[#A3FF12] transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#00B7FF] rounded-full" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 tracking-wide">CONTACT US</h4>
            <ul className="space-y-3 mb-5">
              <li>
                <a href="tel:+254708039015" className="flex items-center gap-3 text-[#94A3B8] text-sm hover:text-[#A3FF12] transition-colors group">
                  <div className="w-8 h-8 bg-[#A3FF12]/10 rounded-lg flex items-center justify-center group-hover:bg-[#A3FF12]/20 transition-colors">
                    <Phone size={14} className="text-[#A3FF12]" />
                  </div>
                  0708 039 015
                </a>
              </li>
              <li>
                <a href="mailto:info@pokeasports.com" className="flex items-center gap-3 text-[#94A3B8] text-sm hover:text-[#00B7FF] transition-colors group">
                  <div className="w-8 h-8 bg-[#00B7FF]/10 rounded-lg flex items-center justify-center group-hover:bg-[#00B7FF]/20 transition-colors">
                    <Mail size={14} className="text-[#00B7FF]" />
                  </div>
                  info@pokeasports.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#94A3B8] text-sm">
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-[#94A3B8]" />
                </div>
                Nairobi, Kenya
              </li>
            </ul>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#A3FF12] text-[#0B1220] px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#8EE010] transition-colors">
              <Zap size={14} />
              Get In Touch
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[#94A3B8] text-xs">© 2024 PokeaSports. All rights reserved. Africa's Football Authority.</p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Use', 'Advertise'].map(item => (
              <a key={item} href="#" className="text-[#94A3B8] text-xs hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
