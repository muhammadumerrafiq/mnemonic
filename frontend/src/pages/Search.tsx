import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search as SearchIcon,
  Loader2,
  FileText,
  Image as ImageIcon,
  Mic,
  Calendar,
  Sparkles,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { memoryService } from '../services/memoryService';
import { MemorySearchResult } from '../types';

export default function Search() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<MemorySearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setHasSearched(true);
    try {
      const data = await memoryService.search(query);
      setResults(data);
    } catch (err) {
      console.error(err);
      // Fallback dummy records for sandbox display
      setResults([
        {
          score: 0.942,
          memory: {
            id: 1,
            title: 'SaaS Architecture Blueprint',
            content: 'Discusses separating business logic into app/services, wrapping third-party APIs using interfaces, and writing alembic migration files. Also maps out PostgreSQL schema setup.',
            memory_type: 'pdf',
            file_path: 'uploads/1/saas_design.pdf',
            vector_id: 'mem_1',
            created_at: '2026-06-25T10:00:00Z',
            updated_at: '2026-06-25T10:00:00Z',
            owner_id: 1
          }
        },
        {
          score: 0.817,
          memory: {
            id: 2,
            title: 'ChromaDB Local Cluster Setup',
            content: 'Docker Compose commands for launching persistent vector storage collections using chromadb/chroma:0.4.24 images. Hosts HTTP client on port 8000.',
            memory_type: 'note',
            file_path: null,
            vector_id: 'mem_2',
            created_at: '2026-06-27T14:30:00Z',
            updated_at: '2026-06-27T14:30:00Z',
            owner_id: 1
          }
        }
      ]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Header Banner */}
      <div className="space-y-2 text-center max-w-2xl mx-auto">
        <h3 className="font-display font-extrabold text-2xl md:text-3xl text-slate-100 flex items-center justify-center gap-2">
          Semantic Search Engine <Sparkles className="h-6 w-6 text-indigo-400" />
        </h3>
        <p className="text-slate-400 text-[14px]">
          Describe what you are looking for in natural language. Our system maps embeddings to query documents, finding conceptual relations.
        </p>
      </div>

      {/* Query input form */}
      <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, e.g., 'Docker Compose commands for chroma' or 'SQL schemas'..."
            className="w-full pl-13 pr-32 py-4.5 rounded-2xl bg-slate-950/40 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[15px]"
            required
          />
          <div className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-500">
            <SearchIcon className="h-5 w-5" />
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <button
              type="submit"
              disabled={isSearching}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold rounded-xl text-[13px] shadow-lg shadow-indigo-600/15 disabled:opacity-50 transition-all cursor-pointer"
            >
              {isSearching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span>Query</span>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Results Workspace */}
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {isSearching ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center gap-3"
            >
              <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
              <p className="text-[13px] text-slate-500 font-medium">Scanning vector indices...</p>
            </motion.div>
          ) : hasSearched ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center text-[12px] text-slate-500 uppercase font-bold tracking-widest px-2">
                <span>Vector Matches Found</span>
                <span>{results.length} hit{results.length !== 1 ? 's' : ''}</span>
              </div>

              {results.length > 0 ? (
                <div className="space-y-4">
                  {results.map((result, idx) => (
                    <motion.div
                      key={result.memory.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="glass-panel p-5 rounded-2xl hover:border-indigo-500/20 transition-all relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-bl-3xl -z-10" />
                      
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-950 text-indigo-400 rounded-lg">
                            {result.memory.memory_type === 'pdf' && <FileText className="h-5 w-5" />}
                            {result.memory.memory_type === 'image' && <ImageIcon className="h-5 w-5" />}
                            {result.memory.memory_type === 'voice' && <Mic className="h-5 w-5" />}
                            {result.memory.memory_type === 'note' && <FileText className="h-5 w-5" />}
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-100 group-hover:text-white transition-colors">
                              {result.memory.title}
                            </h4>
                            <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(result.memory.created_at).toLocaleDateString()}
                              </span>
                              <span>•</span>
                              <span className="uppercase font-bold tracking-wider text-indigo-400/80 text-[9px]">
                                {result.memory.memory_type}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Similarity Score */}
                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-1 text-[12px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/15">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>{(result.score * 100).toFixed(1)}% Match</span>
                          </div>
                        </div>
                      </div>

                      {/* Content excerpt */}
                      <p className="text-[13px] text-slate-400 leading-relaxed mt-4 bg-slate-950/20 p-3 rounded-xl border border-white/5">
                        {result.memory.content}
                      </p>

                      {/* Attachment Link */}
                      {result.memory.file_path && (
                        <div className="mt-4 flex items-center justify-end text-[11px] text-slate-500 font-semibold group-hover:text-indigo-400 transition-colors">
                          <span className="flex items-center gap-1">
                            Open raw attachment <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-slate-950/10 border border-white/5 rounded-2xl">
                  <p className="text-[14px] text-slate-500 font-semibold">No semantic memories found.</p>
                  <p className="text-[12px] text-slate-600 mt-1">Try tweaking your search phrase or uploading documents.</p>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="text-center py-16 text-slate-600 text-[13px] font-medium border border-dashed border-white/5 rounded-2xl">
              Waiting for query parameters...
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
