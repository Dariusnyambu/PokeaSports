import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Clock, Eye, Share2, Facebook, Twitter, Tag, ChevronRight } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import NewsCard from '../components/NewsCard'
import { AdBanner } from '../components/UI'
import { newsArticles } from '../data/mockData'

export default function NewsDetailPage() {
  const { slug } = useParams()
  const article = newsArticles.find(a => a.slug === slug) || newsArticles[0]
  const related = newsArticles.filter(a => a.slug !== slug).slice(0, 4)

  return (
    <MainLayout>
      <Helmet>
        <title>{article.title} – PokeaSports</title>
        <meta name="description" content={article.excerpt} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:image" content={article.image} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#94A3B8] mb-6">
          <Link to="/" className="hover:text-[#A3FF12] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to={`/search?cat=${article.category}`} className="hover:text-[#A3FF12] transition-colors">{article.category}</Link>
          <ChevronRight size={12} />
          <span className="text-white truncate max-w-xs">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article */}
          <article className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Category & Breaking */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3 py-1 rounded-full font-semibold">{article.category}</span>
                {article.breaking && (
                  <span className="flex items-center gap-1 text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full font-bold">
                    <span className="live-dot w-1.5 h-1.5" />BREAKING
                  </span>
                )}
              </div>

              <h1 className="font-heading text-3xl md:text-5xl text-white leading-tight tracking-wide mb-4">{article.title}</h1>
              <p className="text-[#94A3B8] text-lg leading-relaxed mb-5">{article.excerpt}</p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#94A3B8] mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <img src={article.authorAvatar} alt={article.author} className="w-8 h-8 rounded-full border-2 border-[#A3FF12]/40" />
                  <div>
                    <p className="text-white font-semibold text-xs">{article.author}</p>
                    <p className="text-[#94A3B8] text-xs">{article.date}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1"><Clock size={13} />{article.readTime}</span>
                <span className="flex items-center gap-1"><Eye size={13} />{article.views.toLocaleString()} views</span>
                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-xs text-[#94A3B8]">Share:</span>
                  <button className="w-8 h-8 bg-blue-600/20 border border-blue-600/30 text-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-600/30 transition-colors">
                    <Facebook size={14} />
                  </button>
                  <button className="w-8 h-8 bg-sky-500/20 border border-sky-500/30 text-sky-400 rounded-lg flex items-center justify-center hover:bg-sky-500/30 transition-colors">
                    <Twitter size={14} />
                  </button>
                  <button className="w-8 h-8 bg-white/5 border border-white/10 text-[#94A3B8] rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Share2 size={14} />
                  </button>
                </div>
              </div>

              {/* Hero image */}
              <div className="rounded-2xl overflow-hidden mb-6">
                <img src={article.image} alt={article.title} className="w-full h-64 md:h-80 object-cover" />
              </div>

              <AdBanner className="mb-6" />

              {/* Article body */}
              <div className="prose prose-invert max-w-none">
                {(article.content || article.excerpt).split('\n\n').map((para, i) => (
                  <p key={i} className="text-[#CBD5E1] leading-relaxed mb-4 text-base">{para}</p>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-white/10">
                <Tag size={14} className="text-[#94A3B8]" />
                {article.tags?.map(tag => (
                  <Link key={tag} to={`/search?q=${tag}`}
                    className="text-xs bg-white/5 border border-white/10 text-[#94A3B8] px-3 py-1 rounded-full hover:border-[#A3FF12]/50 hover:text-[#A3FF12] transition-all">
                    {tag}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Comments UI */}
            <div className="mt-10 bg-[#121A2B] rounded-2xl border border-white/7 p-6">
              <h3 className="font-heading text-2xl text-white mb-4 tracking-wide">COMMENTS (0)</h3>
              <textarea
                placeholder="Share your thoughts on this story..."
                className="w-full bg-white/5 border border-white/10 text-white placeholder-[#94A3B8] rounded-xl px-4 py-3 text-sm input-glow resize-none h-24"
              />
              <button className="mt-3 bg-[#A3FF12] text-[#0B1220] px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-[#8EE010] transition-colors">
                Post Comment
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <AdBanner size="rectangle" />
            <div className="bg-[#121A2B] rounded-2xl border border-white/7 p-4">
              <h3 className="font-heading text-xl text-white mb-4 tracking-wide">RELATED STORIES</h3>
              <div className="space-y-1">
                {related.map((a, i) => <NewsCard key={a.id} article={a} variant="horizontal" index={i} />)}
              </div>
            </div>
            <AdBanner size="rectangle" />
          </aside>
        </div>
      </div>
    </MainLayout>
  )
}
