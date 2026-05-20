import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, Mail, Clock, MapPin, Send, CheckCircle,
  ChevronDown, ChevronUp, Facebook, Instagram, Youtube,
  MessageSquare, Zap, Shield, Users, Headphones
} from 'lucide-react'
import MainLayout from '../layouts/MainLayout'

// ─── Custom icons ─────────────────────────────────────────────────────────────
const TikTokIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/>
  </svg>
)
const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

// ─── Data ─────────────────────────────────────────────────────────────────────
const contactCards = [
  {
    icon: Phone, label: 'Call Us', value: '0708 039 015',
    sub: 'Mon–Sat, 8am–8pm EAT', accent: '#A3FF12',
    href: 'tel:+254708039015', bg: 'rgba(163,255,18,0.07)',
  },
  {
    icon: Mail, label: 'Email Us', value: 'info@pokeasports.com',
    sub: 'Reply within 24 hours', accent: '#00B7FF',
    href: 'mailto:info@pokeasports.com', bg: 'rgba(0,183,255,0.07)',
  },
  {
    icon: Clock, label: 'Office Hours', value: 'Mon – Saturday',
    sub: '8:00 AM – 8:00 PM EAT', accent: '#A3FF12',
    href: null, bg: 'rgba(163,255,18,0.07)',
  },
  {
    icon: MapPin, label: 'Location', value: 'Nairobi, Kenya',
    sub: 'East African HQ', accent: '#00B7FF',
    href: 'https://maps.google.com/?q=Nairobi,Kenya', bg: 'rgba(0,183,255,0.07)',
  },
]

const socials = [
  { name: 'Facebook', icon: Facebook, color: '#1877F2', bg: 'rgba(24,119,242,0.12)', border: 'rgba(24,119,242,0.3)', href: '#', followers: '128K' },
  { name: 'Instagram', icon: Instagram, color: '#E1306C', bg: 'rgba(225,48,108,0.12)', border: 'rgba(225,48,108,0.3)', href: '#', followers: '94K' },
  { name: 'TikTok', icon: TikTokIcon, color: '#FFFFFF', bg: 'rgba(255,255,255,0.07)', border: 'rgba(255,255,255,0.15)', href: '#', followers: '210K' },
  { name: 'X / Twitter', icon: XIcon, color: '#FFFFFF', bg: 'rgba(255,255,255,0.07)', border: 'rgba(255,255,255,0.15)', href: '#', followers: '67K' },
  { name: 'YouTube', icon: Youtube, color: '#FF0000', bg: 'rgba(255,0,0,0.12)', border: 'rgba(255,0,0,0.3)', href: '#', followers: '45K' },
]

const faqs = [
  {
    icon: Shield,
    q: 'How do I submit an advertising inquiry?',
    a: 'Send your advertising brief to info@pokeasports.com with the subject "Advertising Inquiry". Include your target audience, budget and campaign duration. Our media team responds within 24–48 hours.',
  },
  {
    icon: MessageSquare,
    q: 'Can I submit a news story or tip?',
    a: 'Absolutely! We love community stories. Email us your tip or pitch with the subject "News Submission". Include relevant sources and media. Our editorial team reviews all submissions within 48 hours.',
  },
  {
    icon: Users,
    q: 'Are you open to media partnerships?',
    a: 'Yes! PokeaSports actively seeks partnerships with football clubs, sports agencies and media houses across Africa and beyond. Email us your proposal and we\'ll get back to you promptly.',
  },
  {
    icon: Headphones,
    q: 'I\'m having a technical issue with the site.',
    a: 'We\'re sorry about that! Please email us with your device/browser info, a description of the issue and a screenshot if possible. Our tech team will address it as soon as possible.',
  },
  {
    icon: Zap,
    q: 'How can I join the PokeaSports team?',
    a: 'We occasionally open roles for writers, analysts, videographers and developers. Follow our social pages for announcements, or email your CV and portfolio to info@pokeasports.com.',
  },
]

const subjects = [
  'General Inquiry',
  'Advertising & Sponsorship',
  'News Submission / Tip',
  'Media Partnership',
  'Technical Support',
  'Press & Media',
  'Other',
]

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }
  }),
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  const Icon = item.icon
  return (
    <motion.div variants={fadeUp} custom={index}
      className="border border-white/[0.07] rounded-2xl overflow-hidden bg-[#121A2B] card-glow-hover transition-all">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left group"
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
          style={{ background: open ? 'rgba(163,255,18,0.15)' : 'rgba(255,255,255,0.05)' }}>
          <Icon size={16} style={{ color: open ? '#A3FF12' : '#94A3B8' }} />
        </div>
        <span className="flex-1 text-white font-semibold text-sm md:text-base pr-2 group-hover:text-[#A3FF12] transition-colors">
          {item.q}
        </span>
        <span style={{ color: '#A3FF12' }} className="flex-shrink-0">
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="faq"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 pt-0 text-[#94A3B8] text-sm leading-relaxed border-t border-white/5 pt-4">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required.'
    if (!form.email.trim()) e.email = 'Email address is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.subject) e.subject = 'Please select a subject.'
    if (!form.message.trim()) e.message = 'Message cannot be empty.'
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSuccess(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors(err => ({ ...err, [field]: undefined }))
  }

  const inputClass = (field) =>
    `w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-[#4A5568] text-sm transition-all duration-200 focus:outline-none
    ${errors[field]
      ? 'border-red-500/70 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15)]'
      : 'border-white/10 focus:border-[#A3FF12] focus:shadow-[0_0_0_3px_rgba(163,255,18,0.12)]'
    }`

  return (
    <MainLayout>
      <Helmet>
        <title>Contact PokeaSports – Get In Touch</title>
        <meta name="description" content="Contact PokeaSports editorial, advertising and support teams. Africa's #1 football news platform." />
        <meta property="og:title" content="Contact PokeaSports" />
        <meta property="og:description" content="Reach our editorial, advertising and partnerships team." />
      </Helmet>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[420px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1400&q=80"
            alt="Football stadium"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(11,18,32,0.85) 0%, rgba(11,18,32,0.92) 60%, #0B1220 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(163,255,18,0.06) 0%, transparent 70%)' }} />
        </div>

        {/* Decorative accents */}
        <div className="absolute top-8 left-8 w-24 h-24 rounded-full opacity-10" style={{ background: 'radial-gradient(#A3FF12, transparent)' }} />
        <div className="absolute bottom-8 right-8 w-32 h-32 rounded-full opacity-10" style={{ background: 'radial-gradient(#00B7FF, transparent)' }} />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#A3FF12]/10 border border-[#A3FF12]/30 text-[#A3FF12] text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-widest"
          >
            <Zap size={12} />REACH OUR TEAM
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-heading text-5xl sm:text-7xl text-white tracking-wide leading-none mb-4"
          >
            CONTACT <span className="text-[#A3FF12]">POKEA</span>SPORTS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="text-[#94A3B8] text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Reach our editorial team, advertising department, or partnerships division. We're always ready to connect with football fans, brands and media partners across Africa and beyond.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-16 space-y-16">

        {/* ── CONTACT CARDS ───────────────────────────────────────────── */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 -mt-8 relative z-10"
        >
          {contactCards.map((card, i) => {
            const Icon = card.icon
            const inner = (
              <motion.div
                variants={fadeUp}
                custom={i}
                className="group relative rounded-2xl border border-white/7 p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                style={{ background: card.bg || '#121A2B' }}
              >
                {/* Glow accent */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{ boxShadow: `inset 0 0 30px ${card.accent}18` }} />

                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300"
                  style={{ background: `${card.accent}18`, boxShadow: `0 0 20px ${card.accent}25` }}>
                  <Icon size={24} style={{ color: card.accent }} />
                </div>
                <p className="text-[#94A3B8] text-xs font-semibold uppercase tracking-widest mb-1">{card.label}</p>
                <p className="text-white font-bold text-base mb-1 leading-snug">{card.value}</p>
                <p className="text-[#94A3B8] text-xs">{card.sub}</p>
              </motion.div>
            )
            return card.href ? (
              <a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                {inner}
              </a>
            ) : <div key={i}>{inner}</div>
          })}
        </motion.div>

        {/* ── FORM + MAP ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-3 bg-[#121A2B] rounded-2xl border border-white/7 p-6 md:p-8"
          >
            <motion.div variants={fadeUp} className="mb-7">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-1 h-8 bg-[#A3FF12] rounded-full" />
                <h2 className="font-heading text-3xl text-white tracking-wide">SEND A MESSAGE</h2>
              </div>
              <p className="text-[#94A3B8] text-sm ml-4">Fill in the form and our team will respond as soon as possible.</p>
            </motion.div>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[#A3FF12]/15 flex items-center justify-center mb-5">
                    <CheckCircle size={40} className="text-[#A3FF12]" />
                  </div>
                  <h3 className="font-heading text-3xl text-white mb-2 tracking-wide">MESSAGE SENT!</h3>
                  <p className="text-[#94A3B8] text-sm max-w-sm">Thanks for reaching out. Our team will get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-6 text-sm text-[#A3FF12] border border-[#A3FF12]/40 px-5 py-2 rounded-xl hover:bg-[#A3FF12]/10 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div variants={fadeUp}>
                      <label className="block text-[#94A3B8] text-xs font-semibold uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="e.g. John Kamau"
                        className={inputClass('name')}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <label className="block text-[#94A3B8] text-xs font-semibold uppercase tracking-wider mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                        className={inputClass('email')}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </motion.div>
                  </div>

                  {/* Subject */}
                  <motion.div variants={fadeUp}>
                    <label className="block text-[#94A3B8] text-xs font-semibold uppercase tracking-wider mb-1.5">Subject *</label>
                    <select
                      value={form.subject}
                      onChange={handleChange('subject')}
                      className={`${inputClass('subject')} cursor-pointer`}
                      style={{ WebkitAppearance: 'none' }}
                    >
                      <option value="" disabled className="bg-[#121A2B]">Select a subject…</option>
                      {subjects.map(s => <option key={s} value={s} className="bg-[#121A2B]">{s}</option>)}
                    </select>
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                  </motion.div>

                  {/* Message */}
                  <motion.div variants={fadeUp}>
                    <label className="block text-[#94A3B8] text-xs font-semibold uppercase tracking-wider mb-1.5">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Tell us more about your inquiry…"
                      rows={5}
                      className={`${inputClass('message')} resize-none`}
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.message ? <p className="text-red-400 text-xs">{errors.message}</p> : <span />}
                      <span className="text-[#94A3B8] text-xs">{form.message.length} chars</span>
                    </div>
                  </motion.div>

                  {/* Submit */}
                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-[#A3FF12] text-[#0B1220] px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-[#8EE010] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ boxShadow: loading ? 'none' : '0 0 20px rgba(163,255,18,0.3)' }}
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <><Send size={16} />Send Message</>
                      )}
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Map + Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden bg-[#121A2B] border border-white/7 h-64">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
                style={{ background: 'linear-gradient(135deg, #0d1a1f 0%, #0B1220 100%)' }}>
                <div className="w-14 h-14 rounded-2xl bg-[#00B7FF]/10 flex items-center justify-center mb-3">
                  <MapPin size={26} className="text-[#00B7FF]" />
                </div>
                <h4 className="text-white font-bold mb-1">PokeaSports HQ</h4>
                <p className="text-[#94A3B8] text-sm mb-4">Nairobi, Kenya — East African Headquarters</p>
                <a
                  href="https://maps.google.com/?q=Nairobi,Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#00B7FF]/40 text-[#00B7FF] text-xs px-4 py-2 rounded-full hover:bg-[#00B7FF]/10 transition-colors"
                >
                  <MapPin size={12} />Open in Google Maps
                </a>
              </div>
              {/* Grid pattern decoration */}
              <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Quick contact card */}
            <div className="bg-[#121A2B] rounded-2xl border border-white/7 p-5 space-y-4">
              <h4 className="font-heading text-xl text-white tracking-wide">QUICK CONTACT</h4>
              <a href="tel:+254708039015" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-[#A3FF12]/10 flex items-center justify-center group-hover:bg-[#A3FF12]/20 transition-colors">
                  <Phone size={16} className="text-[#A3FF12]" />
                </div>
                <div>
                  <p className="text-[#94A3B8] text-xs">Call us directly</p>
                  <p className="text-white font-bold text-sm group-hover:text-[#A3FF12] transition-colors">0708 039 015</p>
                </div>
              </a>
              <a href="mailto:info@pokeasports.com" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-[#00B7FF]/10 flex items-center justify-center group-hover:bg-[#00B7FF]/20 transition-colors">
                  <Mail size={16} className="text-[#00B7FF]" />
                </div>
                <div>
                  <p className="text-[#94A3B8] text-xs">Email our team</p>
                  <p className="text-white font-bold text-sm group-hover:text-[#00B7FF] transition-colors">info@pokeasports.com</p>
                </div>
              </a>
              <div className="border-t border-white/5 pt-4">
                <p className="text-[#94A3B8] text-xs mb-2 font-semibold uppercase tracking-wider">Response Time</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white/10 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-[#A3FF12] w-3/4" />
                  </div>
                  <span className="text-[#A3FF12] text-xs font-bold">~24hrs</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── SOCIAL MEDIA ────────────────────────────────────────────── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={fadeUp} className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-8 h-0.5 bg-[#A3FF12]" />
              <h2 className="font-heading text-3xl text-white tracking-wide">FOLLOW THE ACTION</h2>
              <div className="w-8 h-0.5 bg-[#A3FF12]" />
            </div>
            <p className="text-[#94A3B8] text-sm">Stay connected with PokeaSports across all platforms</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {socials.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.a
                  key={s.name}
                  variants={fadeUp}
                  custom={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2"
                  style={{ background: s.bg, borderColor: s.border }}
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                    style={{ background: `${s.color}18`, boxShadow: `0 0 16px ${s.color}25` }}>
                    <Icon size={22} style={{ color: s.color }} />
                  </div>
                  <p className="text-white font-bold text-sm mb-0.5">{s.name}</p>
                  <p className="text-[#94A3B8] text-xs">{s.followers} followers</p>
                </motion.a>
              )
            })}
          </div>
        </motion.section>

        {/* ── FAQ ────────────────────────────────────────────────────── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
        >
          <motion.div variants={fadeUp} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#00B7FF] rounded-full" />
              <h2 className="font-heading text-3xl text-white tracking-wide">FREQUENTLY ASKED</h2>
            </div>
            <p className="text-[#94A3B8] text-sm ml-4">Quick answers to common questions about reaching us.</p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {faqs.map((faq, i) => <FAQItem key={i} item={faq} index={i} />)}
          </div>
        </motion.section>

        {/* ── CTA STRIP ────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(163,255,18,0.12) 0%, rgba(0,183,255,0.08) 100%)' }} />
          <div className="absolute inset-0 border border-[#A3FF12]/20 rounded-2xl" />
          <div className="relative px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap size={18} className="text-[#A3FF12]" />
                <span className="text-[#A3FF12] text-xs font-bold uppercase tracking-widest">Ready to Connect?</span>
              </div>
              <h3 className="font-heading text-3xl md:text-4xl text-white tracking-wide">PARTNER WITH POKEASPORTS</h3>
              <p className="text-[#94A3B8] text-sm mt-1 max-w-md">Reach millions of football fans across Africa. Advertise, collaborate, or share your story with us.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <a href="tel:+254708039015"
                className="flex items-center gap-2 bg-[#A3FF12] text-[#0B1220] px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#8EE010] transition-colors whitespace-nowrap">
                <Phone size={15} />Call Us Now
              </a>
              <a href="mailto:info@pokeasports.com"
                className="flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-white/10 transition-colors whitespace-nowrap">
                <Mail size={15} />Email Team
              </a>
            </div>
          </div>
        </motion.section>

      </div>
    </MainLayout>
  )
}
