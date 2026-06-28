import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Mic,
  Plus,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Trash
} from 'lucide-react';
import { memoryService } from '../services/memoryService';
import { MemoryType } from '../types';

export default function Upload() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [title, setTitle] = useState('');
  const [memoryType, setMemoryType] = useState<MemoryType>('pdf');
  const [noteContent, setNoteContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const [isUploading, setIsUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      
      // Auto-populate title if empty
      if (!title) {
        const cleanName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        setTitle(cleanName);
      }
      
      // Auto-detect type
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'pdf') setMemoryType('pdf');
      else if (['png', 'jpg', 'jpeg', 'webp'].includes(ext || '')) setMemoryType('image');
      else if (['mp3', 'wav', 'm4a', 'ogg'].includes(ext || '')) setMemoryType('voice');
      else if (['mp4', 'mov', 'avi'].includes(ext || '')) setMemoryType('video');
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage('Memory title is required.');
      return;
    }

    setIsUploading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      // Simulate/trigger service call
      await memoryService.createMemory(
        title,
        memoryType,
        memoryType === 'note' ? noteContent : undefined,
        selectedFile || undefined
      );

      setSuccessMessage(`"${title}" was successfully processed and vector indexed!`);
      // Reset forms
      setTitle('');
      setNoteContent('');
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Upload failed. Check connection.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h3 className="font-display font-extrabold text-2xl text-slate-100">Upload Memory Core</h3>
        <p className="text-slate-400 text-[14px]">
          Upload documents or input quick raw logs. The AI pipeline extracts and indexes semantic contents automatically.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[14px] flex items-center gap-3"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>{successMessage}</span>
          </motion.div>
        )}

        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-[14px] flex items-center gap-3"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleUploadSubmit} className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        {/* Title Input */}
        <div className="space-y-2">
          <label className="text-[13px] font-bold text-slate-400 uppercase tracking-wider block">Memory Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Q3 Planning Notes or Expense Statement"
            className="w-full px-4.5 py-3 rounded-xl bg-slate-950/40 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[14px]"
            required
          />
        </div>

        {/* Resource Selection */}
        <div className="space-y-2">
          <label className="text-[13px] font-bold text-slate-400 uppercase tracking-wider block">Memory Type</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { type: 'pdf', label: 'PDF Book', icon: FileText },
              { type: 'image', label: 'Image/OCR', icon: ImageIcon },
              { type: 'voice', label: 'Voice Note', icon: Mic },
              { type: 'note', label: 'Raw Note', icon: Plus },
            ].map((option) => {
              const isSelected = memoryType === option.type;
              return (
                <button
                  type="button"
                  key={option.type}
                  onClick={() => {
                    setMemoryType(option.type as MemoryType);
                    if (option.type === 'note') removeFile();
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-[13px] font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-md shadow-indigo-600/5'
                      : 'bg-slate-950/20 border-white/5 text-slate-400 hover:border-white/15 hover:text-slate-300'
                  }`}
                >
                  <option.icon className="h-5 w-5 mb-2" />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic input areas */}
        <AnimatePresence mode="wait">
          {memoryType === 'note' ? (
            <motion.div
              key="note-area"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              <label className="text-[13px] font-bold text-slate-400 uppercase tracking-wider block">Note Content</label>
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write your logs, thoughts, or metadata here..."
                rows={5}
                className="w-full px-4.5 py-3 rounded-xl bg-slate-950/40 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[14px]"
                required
              />
            </motion.div>
          ) : (
            <motion.div
              key="file-area"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              <label className="text-[13px] font-bold text-slate-400 uppercase tracking-wider block">File Attachment</label>
              
              {!selectedFile ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-indigo-500/40 hover:bg-indigo-600/5 transition-all rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer group"
                >
                  <UploadCloud className="h-10 w-10 text-slate-500 group-hover:text-indigo-400 group-hover:scale-105 transition-all mb-3" />
                  <p className="text-[14px] font-semibold text-slate-300">Drag files here or click to browse</p>
                  <span className="text-[11px] text-slate-500 mt-1">
                    Supports {memoryType.toUpperCase()} files up to 50MB
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    accept={
                      memoryType === 'pdf'
                        ? '.pdf'
                        : memoryType === 'image'
                        ? 'image/*'
                        : memoryType === 'voice'
                        ? 'audio/*'
                        : '*'
                    }
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 rounded-xl bg-indigo-600/5 border border-indigo-500/25">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-5 w-5 text-indigo-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-slate-200 truncate">{selectedFile.name}</p>
                      <p className="text-[10px] text-slate-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash className="h-4.5 w-4.5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-900 flex justify-end">
          <button
            type="submit"
            disabled={isUploading}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold rounded-xl text-[14px] shadow-lg shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all w-full sm:w-auto cursor-pointer"
          >
            {isUploading ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                <span>Processing AI embeddings...</span>
              </>
            ) : (
              <>
                <span>Commit to Memory</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
