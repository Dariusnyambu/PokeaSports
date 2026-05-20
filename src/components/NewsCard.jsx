import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Eye, Tag } from 'lucide-react'

const categoryColors = {
  Transfers: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  News: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Africa: 'bg-green-500/20 text-green-400 border-green-500/30',
  'Premier League': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'La Liga': 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
  Analysis: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
}

export default function NewsCard({ article, variant = 'default', index = 0 }) {
  const catClass = categoryColors[article.category] || 'bg-[#A3FF12]/10 text-[#A3FF12] border-[#A3FF12]/20'

  if (variant === 'horizontal') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group"
      >
        <Link to={`/news/${article.slug}`} className="flex gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
          <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
          </div>
          <div className="flex-1 min-w-0">
            <span className={`inline-block text-xs px-2 py-0.5 rounded border mb-1 ${catClass}`}>{article.category}</span>
            <h4 className="text-white text-sm font-semibold line-clamp-2 leading-snug group-hover:text-[#A3FF12] transition-colors">{article.title}</h4>
            <p className="text-[#94A3B8] text-xs mt-1">{article.readTime}</p>
          </div>
        </Link>
      </motion.div>
    )
  }

  if (variant === 'featured') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08 }}
        className="group relative rounded-2xl overflow-hidden bg-[#121A2B] border border-white/7 news-card-hover card-glow-hover h-full"
      >
        <Link to={`/news/${article.slug}`}>
          <div className="relative overflow-hidden h-52">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121A2B] via-transparent to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${catClass}`}>{article.category}</span>
              {article.breaking && (
                <span className="flex items-center gap-1 text-xs bg-red-500 text-white px-2.5 py-1 rounded-full font-bold">
                  <span className="live-dot w-1.5 h-1.5" />BREAKING
                </span>
              )}
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-white font-bold text-base leading-snug line-clamp-2 mb-2 group-hover:text-[#A3FF12] transition-colors">{article.title}</h3>
            <p className="text-[#94A3B8] text-sm line-clamp-2 mb-3">{article.excerpt}</p>
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <img src={article.authorAvatar} alt={article.author} className="w-5 h-5 rounded-full" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                <span className="flex items-center gap-1"><Eye size={11} />{(article.views / 1000).toFixed(1)}k</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    )
  }

  // default card
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="group rounded-xl overflow-hidden bg-[#121A2B] border border-white/7 news-card-hover card-glow-hover"
    >
      <Link to={`/news/${article.slug}`}>
        <div className="relative overflow-hidden h-44">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className={`absolute bottom-3 left-3 text-xs px-2 py-0.5 rounded border ${catClass}`}>{article.category}</span>
        </div>
        <div className="p-3">
          <h3 className="text-white font-semibold text-sm line-clamp-2 leading-snug mb-2 group-hover:text-[#A3FF12] transition-colors">{article.title}</h3>
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>{article.author}</span>
            <span className="flex items-center gap-1"><Clock size={10} />{article.readTime}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
