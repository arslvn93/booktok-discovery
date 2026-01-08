import React, { useState } from 'react';
import { Background } from './components/Background';
import { ResultCard } from './components/ResultCard';
import { HistoryPanel } from './components/HistoryPanel';
import { extractBookDetails } from './services/bookService';
import { BookResult, HistoryItem } from './types';
import { Sparkles, Search, Loader2, BookOpen, ArrowRight } from './components/ui/Icons';
import { db } from './db';
import { useLiveQuery } from 'dexie-react-hooks';

function App() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<BookResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Live query to the database - automatically updates when DB changes
  const history = useLiveQuery(() => db.books.orderBy('timestamp').reverse().toArray()) ?? [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await extractBookDetails(url);
      setResult(data);
      
      // Save to Database
      await db.books.add({
        ...data,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        originalUrl: url
      });
      
      setUrl(''); // Clear input on success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setResult(item);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleClearHistory = async () => {
      if (confirm('Are you sure you want to delete all books from your library?')) {
          await db.books.clear();
      }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-primary/30 selection:text-white pb-20">
      <Background />

      <main className="container mx-auto px-4 pt-12 md:pt-20">
        
        {/* Branding */}
        <div className={`text-center transition-all duration-700 ${result ? 'mb-8' : 'mb-16'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm animate-fade-in">
            <Sparkles size={14} className="text-secondary" />
            <span className="text-xs font-semibold tracking-widest text-slate-300 uppercase">AI Book Discovery</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-4 drop-shadow-xl">
            Book<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Tok</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto leading-relaxed">
            Find the exact book mentioned in any TikTok video instantly.
          </p>
        </div>

        {/* Interaction Area */}
        <div className="max-w-xl mx-auto relative z-10">
          
          {!result && (
            <div className="animate-slide-up">
              <form onSubmit={handleSubmit} className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-2xl opacity-75 blur-lg group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
                <div className="relative flex items-center bg-surface border border-white/10 rounded-2xl shadow-2xl p-2 transition-transform duration-200 focus-within:scale-[1.01]">
                  <div className="pl-4 text-slate-500">
                    <Search size={20} />
                  </div>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste TikTok link here..."
                    className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 text-lg py-4 px-4 outline-none"
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !url}
                    className="bg-white text-background hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed font-bold py-3 px-6 rounded-xl transition-all duration-200 flex items-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <>
                        Find
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Error Message */}
              {error && (
                <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 flex items-center gap-3 text-sm animate-fade-in backdrop-blur-md">
                   <div className="shrink-0 w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">!</div>
                   {error}
                </div>
              )}
            </div>
          )}

          {/* Loading State Skeleton */}
          {isLoading && !result && (
            <div className="mt-12 text-center animate-fade-in">
              <div className="inline-block relative">
                 <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary/20 to-secondary/20 animate-pulse flex items-center justify-center">
                    <BookOpen className="text-white/50 animate-bounce" size={24} />
                 </div>
              </div>
              <p className="mt-4 text-slate-400 text-sm font-medium tracking-wide animate-pulse">Analyzing video audio & captions...</p>
            </div>
          )}

          {/* Result Card */}
          {result && (
            <ResultCard result={result} onReset={handleReset} />
          )}

          {/* History / Database Panel */}
          {!result && !isLoading && (
            <HistoryPanel 
              history={history} 
              onSelect={handleSelectHistory} 
              onClear={handleClearHistory}
            />
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full p-6 text-center pointer-events-none">
        <p className="text-xs text-slate-600 font-medium">
          Designed for Book Lovers
        </p>
      </footer>
    </div>
  );
}

export default App;