"use client";
import React from 'react';
import { Video, Play, Pause, SkipBack, SkipForward, Scissors, Music, Type } from 'lucide-react';

export default function VideoEditorPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Video className="text-blue-500" /> Video Editor
        </h1>
        <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium">
          Export 1080p
        </button>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex gap-6 overflow-hidden mb-6">
        {/* Media Library */}
        <div className="w-64 glass-dark rounded-2xl border border-white/5 p-4 flex flex-col">
          <div className="flex gap-2 mb-4 border-b border-white/10 pb-4">
            <button className="flex-1 pb-2 border-b-2 border-blue-500 text-white font-medium text-sm">Media</button>
            <button className="flex-1 pb-2 text-slate-400 font-medium text-sm">Audio</button>
            <button className="flex-1 pb-2 text-slate-400 font-medium text-sm">Text</button>
          </div>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-white/10 rounded-xl bg-black/20 text-slate-500 text-sm cursor-pointer hover:bg-black/30">
            + Import Media
          </div>
        </div>

        {/* Video Preview */}
        <div className="flex-1 glass-dark rounded-2xl border border-white/5 flex flex-col overflow-hidden">
          <div className="flex-1 bg-black flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
            <div className="absolute inset-0 border border-white/5 pointer-events-none" />
            <div className="absolute top-4 right-4 bg-black/60 px-2 py-1 rounded text-xs font-mono text-white backdrop-blur-md">
              1920x1080 • 60fps
            </div>
          </div>
          <div className="h-16 border-t border-white/10 flex items-center justify-center gap-6 text-slate-300">
            <button className="hover:text-white"><SkipBack size={20} /></button>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white">
              <Play size={20} className="ml-1" />
            </button>
            <button className="hover:text-white"><SkipForward size={20} /></button>
            <span className="text-xs font-mono ml-4 text-slate-500">00:00:00 / 00:05:30</span>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="h-48 glass-dark rounded-2xl border border-white/5 p-4 flex flex-col">
        <div className="flex items-center gap-4 mb-4 text-slate-400">
          <button title="Split"><Scissors size={18} className="hover:text-white" /></button>
          <button title="Audio"><Music size={18} className="hover:text-white" /></button>
          <button title="Text"><Type size={18} className="hover:text-white" /></button>
        </div>
        <div className="flex-1 relative bg-black/30 rounded-lg border border-white/5 overflow-hidden">
          {/* Time markers */}
          <div className="h-6 border-b border-white/10 flex text-[10px] text-slate-600 font-mono px-2 pt-1 gap-12">
            <span>00:00</span><span>00:30</span><span>01:00</span><span>01:30</span>
          </div>
          {/* Tracks */}
          <div className="absolute top-8 left-4 right-4 h-12 bg-blue-500/20 border border-blue-500/50 rounded flex items-center px-2 text-xs text-blue-200">
            Video Track 1
          </div>
          <div className="absolute top-22 left-4 right-32 h-8 bg-green-500/20 border border-green-500/50 rounded flex items-center px-2 text-xs text-green-200">
            Audio Track 1
          </div>
          {/* Playhead */}
          <div className="absolute top-0 bottom-0 left-1/4 w-0.5 bg-red-500 z-10">
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rounded-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
