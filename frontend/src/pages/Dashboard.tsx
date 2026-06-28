import { motion } from 'framer-motion';
import {
  FileText,
  Image as ImageIcon,
  Mic,
  Video,
  Upload,
  Brain,
  Search,
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { name: 'Total Memories', value: '42', icon: Brain, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  { name: 'PDF Documents', value: '18', icon: FileText, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { name: 'Image OCR Logs', value: '15', icon: ImageIcon, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { name: 'Voice Notes', value: '9', icon: Mic, color: 'text-rose-400', bg: 'bg-rose-500/10' },
];

const mockRecentMemories = [
  { id: 1, title: 'AI Engineering Roadmap 2026', type: 'pdf', date: '2 hours ago', status: 'Indexed' },
  { id: 2, title: 'Receipt of GPU Cloud instance', type: 'image', date: '1 day ago', status: 'Indexed' },
  { id: 3, title: 'Idea dump: vector cache optimization', type: 'note', date: '2 days ago', status: 'Indexed' },
  { id: 4, title: 'FastAPI websocket voice note chat session', type: 'voice', date: '3 days ago', status: 'Processing' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
};

export default function Dashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Welcome Banner */}
      <motion.div
        variants={itemVariants}
        className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl -z-10" />
        <div className="space-y-2">
          <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight text-white flex items-center gap-2">
            Welcome back, Creator <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
          </h3>
          <p className="text-slate-400 max-w-xl text-[14px] md:text-[15px]">
            Your digital memories are semantically cataloged. Search natural concepts, transcribe voice dumps, or chat directly with your files.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/upload">
            <button className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold rounded-xl text-[14px] shadow-lg shadow-indigo-600/25 transition-all cursor-pointer">
              <Upload className="h-4.5 w-4.5" />
              Upload Files
            </button>
          </Link>
          <Link to="/search">
            <button className="flex items-center gap-2 px-5 py-3 bg-slate-900 border border-white/10 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl text-[14px] transition-all cursor-pointer">
              <Search className="h-4.5 w-4.5" />
              Explore Concepts
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Grid Stats */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            className="glass-card p-6 rounded-2xl flex items-center gap-5"
          >
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="space-y-1">
              <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{stat.name}</p>
              <h4 className="font-display font-extrabold text-2xl text-slate-100">{stat.value}</h4>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Database / Recent Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Memories */}
        <motion.div variants={itemVariants} className="glass-panel p-6 rounded-3xl lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-lg text-slate-100 flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-400" />
              Recent Digital Memory Blocks
            </h3>
            <Link to="/search" className="text-[13px] text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {mockRecentMemories.map((memory) => (
              <div
                key={memory.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/20 border border-white/5 hover:border-white/10 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="p-2.5 bg-slate-900 text-slate-400 rounded-lg group-hover:text-indigo-400 transition-colors">
                    {memory.type === 'pdf' && <FileText className="h-5 w-5" />}
                    {memory.type === 'image' && <ImageIcon className="h-5 w-5" />}
                    {memory.type === 'note' && <FileText className="h-5 w-5" />}
                    {memory.type === 'voice' && <Mic className="h-5 w-5" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-slate-200 truncate">{memory.title}</p>
                    <span className="text-[11px] text-slate-500">{memory.date}</span>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full ${
                    memory.status === 'Indexed'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/15 animate-pulse'
                  }`}
                >
                  {memory.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Vector DB Chroma Health Panel */}
        <motion.div variants={itemVariants} className="glass-panel p-6 rounded-3xl space-y-6">
          <h3 className="font-display font-bold text-lg text-slate-100">AI Pipelines Status</h3>
          <div className="space-y-5">
            {/* ChromaDB Status */}
            <div className="space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-slate-400 font-medium">Vector Storage (ChromaDB)</span>
                <span className="text-emerald-400 font-semibold">Online</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div className="w-full h-full bg-emerald-500" />
              </div>
            </div>

            {/* Embedding Service */}
            <div className="space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-slate-400 font-medium">Embedding API (Gemini-001)</span>
                <span className="text-indigo-400 font-semibold">Ready</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div className="w-full h-full bg-indigo-500" />
              </div>
            </div>

            {/* Models Loaded */}
            <div className="pt-4 border-t border-slate-900 space-y-3">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Active Extractors</p>
              <div className="grid grid-cols-2 gap-2 text-[12px]">
                <div className="px-3 py-2 bg-slate-950/40 rounded-xl border border-white/5 text-slate-300">
                  EasyOCR: <span className="text-emerald-400 font-bold">OK</span>
                </div>
                <div className="px-3 py-2 bg-slate-950/40 rounded-xl border border-white/5 text-slate-300">
                  Whisper: <span className="text-emerald-400 font-bold">OK</span>
                </div>
                <div className="px-3 py-2 bg-slate-950/40 rounded-xl border border-white/5 text-slate-300">
                  PyMuPDF: <span className="text-emerald-400 font-bold">OK</span>
                </div>
                <div className="px-3 py-2 bg-slate-950/40 rounded-xl border border-white/5 text-slate-300">
                  OpenCV: <span className="text-emerald-400 font-bold">OK</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
