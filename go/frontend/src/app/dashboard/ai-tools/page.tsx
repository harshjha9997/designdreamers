"use client";
import React, { useState } from 'react';
import { Wand2, Image as ImageIcon, FileText, Type, Hash, Sparkles } from 'lucide-react';

export default function AIToolsPage() {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2 font-poppins flex items-center gap-3">
          <Wand2 className="text-accent" /> AI Studio
        </h1>
        <p className="text-slate-400">Transform your ideas into reality with our powerful AI models.</p>
      </header>

      {/* Main Generator Area */}
      <div className="glass-dark rounded-3xl p-8 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
        
        <h2 className="text-2xl font-bold mb-6">Generate Image</h2>
        <div className="flex flex-col md:flex-row gap-6 relative z-10">
          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Describe what you want to see</label>
              <textarea 
                className="w-full h-32 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white placeholder-slate-500 resize-none"
                placeholder="A futuristic cyberpunk city with neon lights, 4k resolution, cinematic lighting..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StyleBtn label="Realistic" active />
              <StyleBtn label="Anime" />
              <StyleBtn label="Cyberpunk" />
              <StyleBtn label="3D Render" />
            </div>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform">
              <Sparkles className="w-5 h-5" /> Generate Output
            </button>
          </div>
          
          {/* Preview Area */}
          <div className="md:w-1/2 h-80 rounded-2xl bg-black/40 border border-white/5 flex flex-col items-center justify-center text-slate-500">
            <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
            <p>Your generated image will appear here</p>
          </div>
        </div>
      </div>

      {/* Other AI Tools */}
      <h2 className="text-2xl font-bold mt-12 mb-6">More AI Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ToolCard icon={<Type />} title="Caption Generator" desc="Write viral social media captions instantly." />
        <ToolCard icon={<Hash />} title="Hashtag Generator" desc="Find the best hashtags to boost reach." />
        <ToolCard icon={<FileText />} title="Script Writer" desc="Generate YouTube and Reel scripts." />
      </div>
    </div>
  );
}

function StyleBtn({ label, active }: { label: string, active?: boolean }) {
  return (
    <button className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${active ? 'border-primary bg-primary/20 text-white' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}>
      {label}
    </button>
  );
}

function ToolCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl glass-dark border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-300 group-hover:text-primary transition-colors mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2 text-white">{title}</h3>
      <p className="text-slate-400 text-sm">{desc}</p>
    </div>
  );
}
