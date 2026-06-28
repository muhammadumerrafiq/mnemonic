import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  Shield,
  Key,
  Database,
  RefreshCw,
  Trash2,
  CheckCircle,
  HelpCircle,
  Eye,
  EyeOff
} from 'lucide-react';

export default function Settings() {
  // Profiles state
  const [fullName, setFullName] = useState('Dev Sandbox User');
  const [email, setEmail] = useState('sandbox@mnemonic.ai');
  const [geminiKey, setGeminiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  
  // State logs
  const [isSaving, setIsSaving] = useState(false);
  const [isPurging, setIsPurging] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [notif, setNotif] = useState<string | null>(null);

  const triggerNotification = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(null), 3000);
  };

  const handleSaveConfigs = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      triggerNotification('Configuration parameters saved successfully.');
    }, 8000);
  };

  const handleDatabaseSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      triggerNotification('Re-indexed vector DB collections.');
    }, 15000);
  };

  const handleIndexPurge = () => {
    if (confirm('Are you sure you want to flush ChromaDB vector collections? This action is irreversible.')) {
      setIsPurging(true);
      setTimeout(() => {
        setIsPurging(false);
        triggerNotification('All vector records purged.');
      }, 10000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h3 className="font-display font-extrabold text-2xl text-slate-100">System Settings</h3>
        <p className="text-slate-400 text-[14px]">
          Manage SaaS profiles, vector database configurations, and Gemini AI tokens.
        </p>
      </div>

      {notif && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 rounded-xl text-[14px] flex items-center gap-2"
        >
          <CheckCircle className="h-5 w-5" />
          <span>{notif}</span>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Nav tabs (Visual only) */}
        <div className="space-y-2">
          {[
            { name: 'Profile Information', icon: Shield, active: true },
            { name: 'API Credentials', icon: Key, active: false },
            { name: 'Database Admin', icon: Database, active: false },
          ].map((tab) => (
            <div
              key={tab.name}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold transition-all ${
                tab.active
                  ? 'bg-indigo-600/10 border border-indigo-500/20 text-indigo-400'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <tab.icon className="h-4.5 w-4.5" />
              <span>{tab.name}</span>
            </div>
          ))}
        </div>

        {/* Configurations Forms */}
        <div className="md:col-span-2 space-y-6">
          <form onSubmit={handleSaveConfigs} className="glass-panel p-6 rounded-3xl space-y-5">
            <h4 className="font-display font-bold text-[16px] text-slate-200 border-b border-slate-900 pb-3">
              Profile & Keys
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950/40 border border-white/10 text-white focus:outline-none focus:border-indigo-500 text-[13px] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950/40 border border-white/10 text-white focus:outline-none focus:border-indigo-500 text-[13px] transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                  Gemini API Key <HelpCircle className="h-3.5 w-3.5 text-slate-600" title="Used for embedding and LLM queries" />
                </label>
                <span className="text-[10px] text-slate-500 italic">Overrides backend .env value</span>
              </div>
              
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-slate-950/40 border border-white/10 text-white focus:outline-none focus:border-indigo-500 text-[13px] transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  {showKey ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-[13px] transition-all cursor-pointer"
              >
                {isSaving ? 'Saving Configurations...' : 'Save Settings'}
              </button>
            </div>
          </form>

          {/* Database Admin Operations */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h4 className="font-display font-bold text-[16px] text-slate-200 border-b border-slate-900 pb-3 flex items-center gap-1.5">
              Vector Index Administration
            </h4>
            <p className="text-[12px] text-slate-400">
              Trigger maintenance tasks on ChromaDB databases, or hard-purge local embeddings. Use with caution.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleDatabaseSync}
                disabled={isSyncing}
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 border border-white/10 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl text-[12px] transition-all disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>Re-index Vector Database</span>
              </button>

              <button
                onClick={handleIndexPurge}
                disabled={isPurging}
                className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-semibold border border-rose-500/15 rounded-xl text-[12px] transition-all disabled:opacity-50 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Flush Chroma Collections</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
