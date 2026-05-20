import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import MainLayout from '../layouts/MainLayout'

export default function NotFoundPage() {
  return (
    <MainLayout>
      <Helmet><title>404 – Page Not Found | PokeaSports</title></Helmet>
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="relative mb-6">
            <span className="font-heading text-[10rem] leading-none text-white/5 select-none">404</span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-7xl text-[#A3FF12] tracking-widest">404</span>
            </div>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl text-white mb-3 tracking-wide">OFFSIDE! PAGE NOT FOUND</h1>
          <p className="text-[#94A3B8] text-base mb-8 max-w-sm mx-auto">Looks like this page has been transferred to another club. Let's get you back on the pitch.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/" className="bg-[#A3FF12] text-[#0B1220] px-6 py-3 rounded-xl font-bold hover:bg-[#8EE010] transition-colors">
              Back to Home
            </Link>
            <Link to="/live-scores" className="border border-white/20 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/5 transition-colors">
              Live Scores
            </Link>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  )
}
