'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, MessageSquare, ThumbsUp, Share2, Search, Tag, Bell, Users, Send, Zap, Activity, Filter, Globe, Sparkles } from 'lucide-react'

type Post = {
  id: number | string
  user: {
    id: string
    name: string
    avatar: string
  }
  content: string
  type: 'achievement' | 'question'
  likes: number
  comments: Comment[]
  createdAt: string
  tags: { id: string, name: string }[]
}

type Comment = {
  id: number | string
  user: {
    id: string
    name: string
    avatar: string
  }
  content: string
  createdAt: string
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [newPost, setNewPost] = useState('')
  const [postType, setPostType] = useState<'achievement' | 'question'>('achievement')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [isBroadcasting, setIsBroadcasting] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/community/posts')
      const data = await res.json()
      setPosts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch posts:', err)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPost.trim() === '') return
    setIsBroadcasting(true)

    try {
      const res = await fetch('/api/community/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newPost, type: postType })
      })
      if (res.ok) {
        setNewPost('')
        fetchPosts()
      }
    } catch (err) {
      console.error('Failed to create post:', err)
    } finally {
      setIsBroadcasting(false)
    }
  }

  const handleComment = async (postId: string | number, comment: string) => {
    try {
      const res = await fetch(`/api/community/posts/${postId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: comment })
      })
      if (res.ok) {
        fetchPosts()
      }
    } catch (err) {
      console.error('Failed to add comment:', err)
    }
  }

  const handleLike = async (postId: string | number) => {
    try {
      const res = await fetch(`/api/community/posts/${postId}/like`, {
        method: 'POST'
      })
      if (res.ok) {
        // Optimistic UI update or just re-fetch
        fetchPosts()
      }
    } catch (err) {
      console.error('Failed to like post:', err)
    }
  }

  const filteredPosts = posts.filter(post =>
    post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.tags || []).some(tag => tag.name?.toLowerCase().includes(searchTerm.toLowerCase()))
  ).filter(post =>
    selectedTags.length === 0 || (post.tags || []).some(tag => selectedTags.includes(tag.name))
  )

  const allTags = Array.from(new Set(posts.flatMap(post => (post.tags || []).map(t => t.name))))

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-cyan-950/20 p-6 md:p-12 relative overflow-hidden">
      {/* Signal Lines BG Effect */}
      <div className="absolute inset-0 opacity-10 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h1 className="text-6xl font-black text-white tracking-tighter mb-2">NEURAL FEED</h1>
            <div className="flex items-center gap-4">
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em]">Athlete Synchronization Protocol</p>
              <div className="h-px w-20 bg-cyan-500/30" />
              <span className="flex items-center text-[10px] font-bold text-gray-500 uppercase"><Users size={12} className="mr-1.5" /> 1.2k Active Nodes</span>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="flex items-center gap-4 bg-gray-800/40 backdrop-blur-xl p-2 rounded-2xl border border-gray-700 shadow-2xl w-full lg:w-auto">
            <div className="relative flex-grow lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                placeholder="Scan Signal..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-xs font-bold text-white pl-10 pr-4 py-2 outline-none"
              />
            </div>
            <button className="p-2 bg-gray-700 rounded-xl hover:bg-gray-600 transition-colors text-white relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-gray-800" />
            </button>
            <div className="h-8 w-px bg-gray-700" />
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-500 border border-white/20 p-0.5">
              <div className="w-full h-full rounded-[10px] bg-gray-900 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Modulators */}
          <aside className="lg:col-span-1 space-y-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Filter size={12} /> Frequency Filters
              </h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-black transition-all border ${selectedTags.includes(tag)
                      ? 'bg-cyan-500 border-cyan-400 text-white shadow-lg shadow-cyan-500/20'
                      : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-500'
                      }`}
                  >
                    #{tag.toUpperCase()}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-gray-800/40 border border-gray-700 rounded-3xl p-6 backdrop-blur-md">
              <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Signal Status</h3>
              <div className="space-y-4">
                {[
                  { label: 'Latency', value: '4ms', color: 'green' },
                  { label: 'Bandwidth', value: 'High', color: 'cyan' },
                  { label: 'Auth Status', value: 'Verified', color: 'blue' }
                ].map(st => (
                  <div key={st.label} className="flex justify-between items-center text-[10px] uppercase font-black">
                    <span className="text-gray-600">{st.label}</span>
                    <span className={`text-${st.color}-400`}>{st.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </aside>

          {/* Main Feed */}
          <div className="lg:col-span-3 space-y-10">
            {/* Broadcast Terminal */}
            <motion.form
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              onSubmit={handleSubmit}
              className="bg-gray-800/60 border border-gray-700 rounded-[32px] p-8 shadow-2xl backdrop-blur-md relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-600 to-blue-500" />

              <div className="flex items-center gap-4 mb-6">
                <div className="flex bg-gray-900/80 p-1 rounded-2xl border border-gray-700">
                  {[
                    { id: 'achievement', icon: Award, label: 'Achievement', color: 'amber' },
                    { id: 'question', icon: MessageSquare, label: 'Inquiry', color: 'cyan' }
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPostType(t.id as any)}
                      className={`flex items-center px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${postType === t.id ? 'bg-gray-700 text-white shadow-inner' : 'text-gray-500'
                        }`}
                    >
                      <t.icon size={14} className={`mr-2 transition-colors ${postType === t.id ? `text-${t.color}-400` : ''}`} />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Initialize broadcast sequence..."
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-2xl p-6 text-sm font-bold text-white placeholder-gray-600 outline-none focus:border-cyan-500/50 transition-all min-h-[120px] resize-none"
                />
                <button
                  type="submit"
                  disabled={isBroadcasting}
                  className="absolute bottom-4 right-4 bg-gradient-to-r from-cyan-600 to-blue-500 text-white p-3 rounded-xl shadow-lg shadow-cyan-500/30 hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isBroadcasting ? <Zap className="animate-pulse" size={18} /> : <Send size={18} />}
                </button>
              </div>
            </motion.form>

            {/* Posts Feed */}
            <div className="space-y-8 pr-2 max-h-[100vh] overflow-y-auto custom-scrollbar">
              <AnimatePresence>
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/30 border border-gray-700 hover:border-cyan-500/30 rounded-[40px] p-8 transition-all shadow-xl group relative"
                  >
                    <div className="absolute top-8 right-8">
                      {post.type === 'achievement' ? (
                        <Award className="text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" size={24} />
                      ) : (
                        <MessageSquare className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" size={24} />
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 rounded-2xl border-2 border-gray-700 p-1 group-hover:border-cyan-500/50 transition-colors">
                        <img src={post.user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user?.name}`} alt={post.user?.name} className="w-full h-full rounded-xl object-cover" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white tracking-tight">{post.user?.name}</h3>
                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center">
                          <Globe size={10} className="mr-1.5" /> Synchronized {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <p className="text-white text-lg font-bold leading-relaxed mb-8">
                      {post.content}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {(post.tags || []).map(tag => (
                        <span key={tag.id} className="text-[10px] font-black text-cyan-500 bg-cyan-500/5 px-3 py-1 rounded-full border border-cyan-500/20">
                          #{tag.name.toUpperCase()}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 pt-6 border-t border-gray-700/50">
                      <button
                        onClick={() => handleLike(post.id)}
                        className="flex items-center gap-2 group/btn"
                      >
                        <div className="bg-gray-800 p-2 rounded-xl group-hover/btn:bg-blue-500/20 transition-all">
                          <ThumbsUp size={16} className="text-gray-500 group-hover/btn:text-blue-400" />
                        </div>
                        <span className="text-xs font-black text-gray-500 group-hover/btn:text-white transition-colors">{post.likes} <span className="text-[10px] ml-1">Votes</span></span>
                      </button>

                      <button className="flex items-center gap-2 group/btn">
                        <div className="bg-gray-800 p-2 rounded-xl group-hover/btn:bg-cyan-500/20 transition-all">
                          <MessageSquare size={16} className="text-gray-500 group-hover/btn:text-cyan-400" />
                        </div>
                        <span className="text-xs font-black text-gray-500 group-hover/btn:text-white transition-colors">{post.comments.length} <span className="text-[10px] ml-1">Signals</span></span>
                      </button>

                      <button className="flex items-center gap-2 group/btn ml-auto">
                        <div className="bg-gray-800 p-2 rounded-xl group-hover/btn:bg-purple-500/20 transition-all">
                          <Share2 size={16} className="text-gray-500 group-hover/btn:text-purple-400" />
                        </div>
                      </button>
                    </div>

                    {/* Comments Section */}
                    <AnimatePresence>
                      {post.comments.length > 0 && (
                        <div className="mt-8 pt-8 border-t border-gray-700/30 space-y-4">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="flex gap-4 group/comment">
                              <img src={comment.user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.user?.name}`} className="w-8 h-8 rounded-lg" alt="" />
                              <div className="flex-grow">
                                <div className="bg-gray-800/50 rounded-2xl rounded-tl-none p-4 border border-gray-700 group-hover/comment:border-gray-600 transition-all">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="text-[10px] font-black text-white uppercase">{comment.user?.name}</span>
                                    <span className="text-[8px] font-bold text-gray-600">8m ago</span>
                                  </div>
                                  <p className="text-xs font-medium text-gray-300 leading-normal">{comment.content}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </AnimatePresence>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const comment = (e.currentTarget.elements.namedItem('comment') as HTMLInputElement).value
                        if (comment.trim()) {
                          handleComment(post.id, comment)
                          e.currentTarget.reset()
                        }
                      }}
                      className="mt-6 flex gap-2"
                    >
                      <input
                        type="text"
                        name="comment"
                        placeholder="Transmit sub-signal..."
                        className="flex-grow bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-2 text-xs font-bold text-white placeholder-gray-700 outline-none focus:border-cyan-500/50 transition-all"
                      />
                      <button type="submit" className="p-2 bg-gray-800 text-cyan-400 rounded-xl hover:bg-cyan-500 hover:text-white transition-all">
                        <Send size={14} />
                      </button>
                    </form>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #22d3ee;
        }
      `}</style>
    </div>
  )
}
