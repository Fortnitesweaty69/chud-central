/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  X, 
  Maximize2, 
  ExternalLink, 
  TrendingUp, 
  Clock, 
  Star,
  ChevronLeft,
  LayoutGrid
} from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => {
              setSelectedGame(null);
              setActiveCategory('All');
              setSearchQuery('');
            }}
          >
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
              <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight hidden sm:block">
              ZENITH<span className="text-emerald-500">GAMES</span>
            </span>
          </div>

          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-800/50 border border-white/5 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-zinc-600"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-white transition-colors hidden md:block">
              <Star className="w-5 h-5" />
            </button>
            <button className="p-2 text-zinc-400 hover:text-white transition-colors hidden md:block">
              <Clock className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <AnimatePresence mode="wait">
          {!selectedGame ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              {/* Hero Section */}
              <section className="relative h-64 rounded-3xl overflow-hidden group">
                <img 
                  src="https://picsum.photos/seed/gaming/1200/400?blur=2" 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-8 left-8 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-medium text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>Trending Now</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-display font-bold">Level Up Your Break</h1>
                  <p className="text-zinc-400 max-w-md">The ultimate collection of unblocked games for school or work. No downloads, just play.</p>
                </div>
              </section>

              {/* Categories */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      activeCategory === cat 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Games Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredGames.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedGame(game)}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 game-card-hover">
                      <img 
                        src={game.thumbnail} 
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute top-3 right-3">
                        <span className="bg-black/50 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border border-white/10">
                          {game.category}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <h3 className="font-medium text-zinc-200 group-hover:text-emerald-400 transition-colors">{game.title}</h3>
                      <div className="flex items-center gap-1 text-zinc-500 text-xs">
                        <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                        <span>4.8</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredGames.length === 0 && (
                <div className="text-center py-20">
                  <LayoutGrid className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-zinc-400">No games found</h3>
                  <p className="text-zinc-600">Try adjusting your search or category filters</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col gap-6"
            >
              {/* Player Header */}
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Library</span>
                </button>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-zinc-900 rounded-lg text-zinc-400 hover:text-white transition-colors border border-white/5">
                    <Maximize2 className="w-5 h-5" />
                  </button>
                  <a 
                    href={selectedGame.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-zinc-900 rounded-lg text-zinc-400 hover:text-white transition-colors border border-white/5"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Game Frame */}
              <div className="relative aspect-video w-full bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/5">
                <iframe
                  src={selectedGame.url}
                  className="w-full h-full border-none"
                  title={selectedGame.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Game Info */}
              <div className="glass rounded-3xl p-8 flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-display font-bold">{selectedGame.title}</h2>
                    <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-emerald-500/20">
                      {selectedGame.category}
                    </span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">
                    Enjoy {selectedGame.title} on Zenith Games. This unblocked version is optimized for performance and works across all modern browsers. No downloads or installations required.
                  </p>
                  <div className="flex items-center gap-6 pt-2">
                    <div className="flex flex-col">
                      <span className="text-zinc-500 text-xs uppercase tracking-wider font-bold">Rating</span>
                      <div className="flex items-center gap-1 text-emerald-400">
                        <Star className="w-4 h-4 fill-emerald-400" />
                        <span className="font-bold">4.8/5</span>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-zinc-500 text-xs uppercase tracking-wider font-bold">Plays</span>
                      <span className="text-zinc-200 font-bold">12.4k</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-zinc-500 text-xs uppercase tracking-wider font-bold">Status</span>
                      <div className="flex items-center gap-1.5 text-emerald-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-bold">Online</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-full md:w-64 space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-500">Controls</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-xl border border-white/5">
                      <span className="text-sm text-zinc-400">Move</span>
                      <span className="text-xs font-mono bg-zinc-700 px-2 py-1 rounded text-zinc-200">WASD / Arrows</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-xl border border-white/5">
                      <span className="text-sm text-zinc-400">Action</span>
                      <span className="text-xs font-mono bg-zinc-700 px-2 py-1 rounded text-zinc-200">Space</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Gamepad2 className="text-white w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                ZENITH<span className="text-emerald-500">GAMES</span>
              </span>
            </div>
            <p className="text-zinc-500 max-w-sm text-sm">
              The premier destination for high-quality, unblocked web games. Curated for performance and accessibility.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-400">Platform</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Browse Games</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Trending</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">New Releases</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-400">Support</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Report Bug</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Request Game</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
          <p>© 2024 Zenith Games. All rights reserved.</p>
          <p>Built for the web. No trackers. No bloat.</p>
        </div>
      </footer>
    </div>
  );
}
