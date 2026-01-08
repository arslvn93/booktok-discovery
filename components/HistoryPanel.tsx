import React from 'react';
import { HistoryItem } from '../types';
import { BookOpen, User, Trash2, ArrowRight, History } from './ui/Icons';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-12 animate-fade-in">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-slate-400 font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
          <History size={14} />
          Your Library ({history.length})
        </h3>
        <button 
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md border border-white/5 hover:bg-white/10"
        >
          <Trash2 size={12} />
          Clear All
        </button>
      </div>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group bg-surface/40 hover:bg-surface/80 border border-white/5 hover:border-white/10 rounded-xl p-3 cursor-pointer transition-all duration-300 flex items-center justify-between backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-white/5 shrink-0 group-hover:scale-105 transition-transform">
                <BookOpen size={16} className="text-primary/70 group-hover:text-primary transition-colors" />
              </div>
              <div className="min-w-0">
                <p className="text-slate-200 font-medium text-sm truncate group-hover:text-white transition-colors">{item.book_title}</p>
                <p className="text-slate-500 text-xs truncate flex items-center gap-1">
                  <User size={10} />
                  {item.author}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
                 <ArrowRight size={14} className="text-slate-600 group-hover:text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                 <span className="text-[10px] text-slate-600">
                    {new Date(item.timestamp).toLocaleDateString()}
                 </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};