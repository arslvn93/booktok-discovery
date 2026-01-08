import React from 'react';
import { BookResult } from '../types';
import { BookOpen, User, Quote, Sparkles, CheckCircle, Share2, ExternalLink } from './ui/Icons';

interface ResultCardProps {
  result: BookResult;
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const { book_title, author, evidence, confidence } = result;

  const handleAmazonSearch = () => {
    const query = encodeURIComponent(`${book_title} by ${author}`);
    window.open(`https://www.amazon.ca/s?k=${query}`, '_blank');
  };

  const handleShare = async () => {
      if (navigator.share) {
          try {
              await navigator.share({
                  title: `BookTok Find: ${book_title}`,
                  text: `I found "${book_title}" by ${author} using BookTok Discovery!`,
              });
          } catch (err) {
              console.log("Share canceled");
          }
      }
  };

  return (
    <div className="w-full max-w-md mx-auto animate-slide-up">
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-surface/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
          
          {/* Header Badge */}
          <div className="flex justify-between items-start mb-6">
            <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 border
              ${confidence === 'high' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                confidence === 'medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                'bg-red-500/10 text-red-400 border-red-500/20'}`}>
              <CheckCircle size={12} />
              {confidence} Confidence
            </div>
            <button onClick={handleShare} className="text-slate-400 hover:text-white transition-colors">
                <Share2 size={18} />
            </button>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <BookOpen className="text-white" size={32} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                {book_title}
              </h2>
              <div className="flex items-center justify-center gap-2 text-slate-400 text-lg">
                <User size={16} />
                <span className="font-medium">{author}</span>
              </div>
            </div>

            {/* Evidence Section */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                <Sparkles size={12} className="text-accent" />
                Evidence Found
              </div>
              <div className="space-y-3">
                <div className="relative pl-6">
                  <Quote size={14} className="absolute left-0 top-1 text-slate-600" />
                  <p className="text-sm text-slate-300 italic leading-relaxed">"{evidence.book_title_quote}"</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 gap-3 pt-2">
               <button 
                onClick={handleAmazonSearch}
                className="flex items-center justify-center gap-2 w-full bg-white text-background font-bold py-3.5 px-4 rounded-xl hover:bg-slate-200 transition-all active:scale-[0.98] group/btn"
              >
                Find on Amazon
                <ExternalLink size={16} className="text-slate-600 group-hover/btn:text-slate-900 transition-colors" />
              </button>
              <button 
                onClick={onReset}
                className="w-full py-3 text-sm text-slate-400 hover:text-white transition-colors"
              >
                Scan Another Video
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};