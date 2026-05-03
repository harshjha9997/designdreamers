"use client";
import React from 'react';
import { Image as ImageIcon, Sliders, Layers, Download, Crop, Type, Paintbrush } from 'lucide-react';

export default function PhotoEditorPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <ImageIcon className="text-purple-500" /> Photo Editor
        </h1>
        <button className="px-6 py-2 rounded-lg bg-primary text-white font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors">
          <Download size={18} /> Export HD
        </button>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Tools Sidebar */}
        <div className="w-20 glass-dark rounded-2xl border border-white/5 flex flex-col items-center py-6 gap-6">
          <ToolIcon icon={<Crop />} label="Crop" active />
          <ToolIcon icon={<Sliders />} label="Adjust" />
          <ToolIcon icon={<Layers />} label="Filters" />
          <ToolIcon icon={<Type />} label="Text" />
          <ToolIcon icon={<Paintbrush />} label="Draw" />
        </div>

        {/* Canvas Area */}
        <div className="flex-1 glass-dark rounded-2xl border border-white/5 flex items-center justify-center relative overflow-hidden bg-[#0f172a]">
          {/* Pattern Background for Canvas */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <div className="relative z-10 w-3/4 h-3/4 rounded-xl flex flex-col items-center justify-center shadow-2xl overflow-hidden bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center cursor-crosshair">
            {/* The image is acting as the background of this container. Filters will apply here */}
          </div>
        </div>

        {/* Properties Panel */}
        <div className="w-72 glass-dark rounded-2xl border border-white/5 p-6 overflow-y-auto custom-scrollbar">
          <h3 className="font-semibold mb-6">Adjustments</h3>
          <div className="space-y-6">
            <SliderControl label="Brightness" value="25" />
            <SliderControl label="Contrast" value="10" />
            <SliderControl label="Saturation" value="45" />
            <SliderControl label="Blur" value="0" />
            
            <div className="pt-6 border-t border-white/10">
              <h4 className="text-sm font-medium text-slate-400 mb-3">AI Tools</h4>
              <button className="w-full py-3 mb-3 rounded-xl bg-gradient-to-r from-primary/20 to-transparent hover:bg-primary/30 text-sm font-medium border border-primary/50 text-white transition-colors flex items-center justify-between px-4">
                Remove Background <span className="px-2 py-0.5 bg-primary rounded text-[10px] uppercase font-bold">Pro</span>
              </button>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-accent/20 to-transparent hover:bg-accent/30 text-sm font-medium border border-accent/50 text-white transition-colors flex items-center justify-between px-4">
                Magic Eraser <span className="px-2 py-0.5 bg-accent rounded text-[10px] uppercase font-bold">Pro</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolIcon({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${active ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function SliderControl({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-100 font-mono bg-black/50 px-2 py-0.5 rounded">{value}</span>
      </div>
      <input type="range" defaultValue={value} className="w-full accent-primary h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
    </div>
  );
}
