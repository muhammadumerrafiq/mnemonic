import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Brain,
  User as UserIcon,
  Loader2,
  FileText,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { memoryService } from '../services/memoryService';
import { ChatMessage, Memory } from '../types';

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am Mnemonic, your memory-grounded AI search assistant. Ask me questions about any notes or uploaded files, and I will query your embeddings to compile an answer.",
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [activeSources, setActiveSources] = useState<Memory[]>([]);
  
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isReplying]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isReplying) return;

    const userQuery = inputValue;
    setInputValue('');
    
    // Add user message to log
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: userQuery,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsReplying(true);
    setActiveSources([]);

    try {
      // Call chat api service
      const data = await memoryService.chat(userQuery);
      
      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: data.response,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      if (data.sources) {
        setActiveSources(data.sources);
      }
    } catch (err) {
      console.error(err);
      // Mock sandbox fallback in case of errors
      setTimeout(() => {
        const dummyReply: ChatMessage = {
          id: `msg_${Date.now() + 2}`,
          role: 'assistant',
          content: `I processed your question: "${userQuery}". This is a mock response because the FastAPI backend is running in developer sandbox mode. To enable real context processing, configure your Gemini API Key in the server variables (.env).`,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, dummyReply]);
        setIsReplying(false);
      }, 1000);
      return;
    }
    setIsReplying(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-5xl mx-auto border border-white/5 bg-slate-950/20 rounded-3xl overflow-hidden relative">
      {/* Active Citations Drawer */}
      <div className="glass-header px-6 py-3 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <Brain className="h-4.5 w-4.5 text-indigo-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-slate-300">Semantic Chat Portal</span>
        </div>
        {activeSources.length > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] bg-indigo-500/10 text-indigo-400 px-2.5 py-1 rounded-full border border-indigo-500/15">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
            <span>Context Grounded: {activeSources.length} Source{activeSources.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* Messages Terminal Scroll */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => {
          const isAssistant = message.role === 'assistant';
          return (
            <div
              key={message.id}
              className={`flex items-start gap-3.5 max-w-[85%] ${isAssistant ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Avatar icons */}
              <div className={`p-2 rounded-xl shrink-0 ${isAssistant ? 'bg-indigo-600/10 text-indigo-400' : 'bg-slate-900 text-slate-300'}`}>
                {isAssistant ? <Brain className="h-4.5 w-4.5" /> : <UserIcon className="h-4.5 w-4.5" />}
              </div>

              {/* Message body */}
              <div className="space-y-1.5">
                <div
                  className={`px-4.5 py-3 rounded-2xl text-[14px] leading-relaxed ${
                    isAssistant
                      ? 'bg-slate-900/60 border border-white/5 text-slate-100 rounded-tl-sm'
                      : 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-600/10'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                <span className="text-[10px] text-slate-600 block px-1">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Reply Loader */}
        {isReplying && (
          <div className="flex items-start gap-3.5 max-w-[80%] mr-auto">
            <div className="p-2 rounded-xl bg-indigo-600/10 text-indigo-400 shrink-0">
              <Brain className="h-4.5 w-4.5" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900/60 border border-white/5 text-slate-400 text-[13px] flex items-center gap-2 rounded-tl-sm">
              <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
              <span>Searching memory files and compiling response...</span>
            </div>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      {/* Sources Display drawer */}
      {activeSources.length > 0 && (
        <div className="px-6 py-3 bg-slate-950/40 border-t border-white/5 flex flex-wrap gap-2.5 items-center">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mr-1.5">Citations:</span>
          {activeSources.map((source) => (
            <div
              key={source.id}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 border border-white/5 rounded-lg text-[11px] text-slate-300"
            >
              <FileText className="h-3.5 w-3.5 text-indigo-400" />
              <span>{source.title}</span>
            </div>
          ))}
        </div>
      )}

      {/* Input panel form */}
      <form onSubmit={handleSendMessage} className="p-4 bg-slate-950/60 border-t border-white/5 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask Mnemonic something about your memories..."
          className="flex-1 px-4.5 py-3.5 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[14px]"
          disabled={isReplying}
          required
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isReplying}
          className="p-3.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-600/15 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Send className="h-4.5 w-4.5" />
        </button>
      </form>
    </div>
  );
}
