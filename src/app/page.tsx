"use client";

import { useState, useRef, useEffect } from 'react';

type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  trustRating?: number;
};

const personas = [
  { id: 'us-english', label: 'US English', desc: 'Direct, clear, & professional' },
  { id: 'jp-japanese', label: 'Japanese', desc: 'High-Context & polite' },
  { id: 'tw-chinese', label: 'Taiwanese', desc: 'Warm & community-oriented' }
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [persona, setPersona] = useState(personas[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          persona
        })
      });

      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', content: data.text };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', content: 'An error occurred. Please try again.' };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const rateTrust = (msgId: string, rating: number) => {
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, trustRating: rating } : m));
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-[1400px] h-[90vh]">
        
        {/* Sidebar */}
        <aside className="w-full lg:w-80 flex flex-col shrink-0">
          <div className="glass-panel p-8 animate-fade-in flex-1 flex flex-col">
            <div className="mb-10">
              <h1 className="text-3xl font-extrabold tracking-tight mb-2 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Plurilingual AI</h1>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Research Instrument: Cultural Trust</p>
            </div>
            
            <h2 className="text-sm uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500 mb-4">Select Persona</h2>
            <div className="flex flex-col gap-4 flex-1">
              {personas.map(p => (
                <label 
                  key={p.id} 
                  className={`relative cursor-pointer p-5 rounded-2xl transition-all duration-300 overflow-hidden ${persona === p.id ? 'bg-indigo-600/10 dark:bg-indigo-400/10 shadow-inner' : 'bg-white/40 dark:bg-slate-800/40 hover:bg-white/60 dark:hover:bg-slate-700/60 shadow-sm'}`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${persona === p.id ? 'bg-indigo-500' : 'bg-transparent'}`} />
                  
                  <div className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${persona === p.id ? 'border-indigo-500' : 'border-slate-400'}`}>
                      <div className={`w-2.5 h-2.5 rounded-full bg-indigo-500 transition-all ${persona === p.id ? 'scale-100' : 'scale-0'}`} />
                    </div>
                    <span className={`font-semibold tracking-tight ${persona === p.id ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-700 dark:text-slate-300'}`}>
                      {p.label}
                    </span>
                  </div>
                  <p className="text-xs mt-2 ml-9 font-medium text-slate-500 dark:text-slate-400">
                    {p.desc}
                  </p>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Chat Interface */}
        <section className="flex-1 glass-panel flex flex-col overflow-hidden animate-fade-in relative shadow-2xl">
          {/* Header */}
          <div className="px-8 py-5 border-b border-white/20 dark:border-slate-700/30 bg-white/20 dark:bg-slate-900/20 backdrop-blur-md z-10 flex items-center justify-between">
            <h2 className="font-semibold tracking-tight">Active Persona: <span className="text-indigo-600 dark:text-indigo-400 font-bold">{personas.find(p => p.id === persona)?.label}</span></h2>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-400"></span>
            </div>
          </div>

          {/* Message Area */}
          <div className="flex-1 p-8 overflow-y-auto flex flex-col gap-6">
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 dark:text-slate-400 animate-fade-in gap-6">
                <div className="w-24 h-24 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <svg className="w-10 h-10 text-indigo-500 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                <p className="max-w-md text-lg tracking-tight">Begin a conversation to observe how cultural framing shapes AI interactions.</p>
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className={`flex flex-col animate-fade-in ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-3xl text-sm md:text-base shadow-sm ${m.role === 'user' ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-br-sm' : 'bg-white/70 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 rounded-bl-sm border border-white/40 dark:border-slate-700/50 backdrop-blur-sm'}`}>
                    <p className="whitespace-pre-wrap leading-relaxed tracking-wide">{m.content}</p>
                  </div>
                  
                  {m.role === 'ai' && (
                    <div className="mt-3 flex items-center gap-3 px-3">
                      <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">Trust Score</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button 
                            key={star}
                            onClick={() => rateTrust(m.id, star)}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all duration-300 hover:scale-110 ${m.trustRating && m.trustRating >= star ? 'bg-amber-400 text-white shadow-md' : 'bg-white/40 dark:bg-slate-700/40 text-slate-400 dark:text-slate-500 hover:bg-amber-100 dark:hover:bg-slate-600'}`}
                            title={`Rate ${star} stars`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex items-start animate-fade-in">
                <div className="bg-white/70 dark:bg-slate-800/70 p-5 rounded-3xl rounded-bl-sm shadow-sm border border-white/40 dark:border-slate-700/50 flex gap-2 items-center backdrop-blur-sm">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/20 dark:border-slate-700/30 bg-white/30 dark:bg-slate-900/40 backdrop-blur-xl">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-3 relative max-w-4xl mx-auto"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message the AI..."
                className="flex-1 bg-white/70 dark:bg-slate-800/70 border border-white/50 dark:border-slate-700/50 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-400 text-slate-900 dark:text-slate-100 shadow-inner"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold tracking-wide transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>Send</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
