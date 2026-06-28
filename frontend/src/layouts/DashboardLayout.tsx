import React, { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  UploadCloud,
  MessageSquareCode,
  Settings,
  BrainCircuit,
  LogOut,
  Menu,
  X,
  User as UserIcon
} from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
}

const sidebarItems: SidebarItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Semantic Search', path: '/search', icon: Search },
  { name: 'Memory Upload', path: '/upload', icon: UploadCloud },
  { name: 'Memory Chat (RAG)', path: '/chat', icon: MessageSquareCode },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('mnemonic_token');
    // For development convenience: navigate back or reload
    navigate('/dashboard');
  };

  const getPageTitle = () => {
    const activeItem = sidebarItems.find(item => item.path === location.pathname);
    return activeItem ? activeItem.name : 'Mnemonic Memory Engine';
  };

  return (
    <div className="flex min-h-screen bg-[#080c14] text-slate-100 font-sans">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-72 glass-nav sticky top-0 h-screen p-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-4 mb-8">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/20">
            <BrainCircuit className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Mnemonic
            </h1>
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Memory Search Engine</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <div
                  className={`relative flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium transition-all duration-300 group cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-violet-600/10 border-l-2 border-indigo-500 rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon
                    className={`h-5 w-5 transition-transform duration-300 group-hover:scale-105 ${
                      isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-300'
                    }`}
                  />
                  <span className="relative z-10 text-[14px]">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Card Footer */}
        <div className="pt-6 border-t border-slate-900">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/40 border border-white/5 mb-4">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-slate-200 truncate">Dev Sandbox User</p>
              <p className="text-[10px] text-slate-500 truncate">sandbox@mnemonic.ai</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3.5 px-4 py-3 text-[14px] font-medium text-rose-400/80 hover:text-rose-400 rounded-xl hover:bg-rose-500/5 transition-colors cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex md:hidden bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="w-72 bg-[#080c14] h-full p-6 flex flex-col border-r border-white/5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <BrainCircuit className="h-6 w-6 text-indigo-500" />
                  <span className="font-display font-extrabold text-xl">Mnemonic</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {sidebarItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div
                        className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium transition-all ${
                          isActive
                            ? 'bg-indigo-600/10 border-l-2 border-indigo-500 text-indigo-400'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <item.icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </div>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-6 border-t border-slate-900 mt-auto">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3.5 px-4 py-3 text-rose-400 hover:bg-rose-500/5 rounded-xl transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Panel Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="glass-header sticky top-0 z-40 flex items-center justify-between px-6 py-4 md:py-5 h-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/60"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h2 className="font-display font-bold text-xl md:text-2xl text-slate-100 tracking-tight">
              {getPageTitle()}
            </h2>
          </div>

          {/* Dev Badge indicator */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-[11px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
              SaaS Seed Sandbox
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
