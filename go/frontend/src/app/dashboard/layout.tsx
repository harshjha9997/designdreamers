"use client";
import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Image as ImageIcon, Video, Wand2, CreditCard, Settings, LogOut, TrendingUp, Users } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 fixed h-[calc(100vh-5rem)] glass-dark border-r border-white/5 flex flex-col p-4">
        <nav className="flex-1 space-y-2 mt-4 overflow-y-auto pr-2 custom-scrollbar">
          <NavItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem href="/dashboard/photo-editor" icon={<ImageIcon size={20} />} label="Photo Editor" />
          <NavItem href="/dashboard/video-editor" icon={<Video size={20} />} label="Video Editor" />
          <NavItem href="/dashboard/ai-tools" icon={<Wand2 size={20} />} label="AI Generators" />
          <NavItem href="/dashboard/marketing" icon={<TrendingUp size={20} />} label="Marketing Services" />
          <NavItem href="/dashboard/community" icon={<Users size={20} />} label="Dream Hub" />
          <NavItem href="/dashboard/billing" icon={<CreditCard size={20} />} label="Billing & Rewards" />
        </nav>
        
        <div className="pt-4 border-t border-white/10 space-y-2">
          <NavItem href="/dashboard/settings" icon={<Settings size={20} />} label="Settings" />
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-red-400 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
          ? 'bg-gradient-to-r from-primary/20 to-transparent border-l-4 border-primary text-white' 
          : 'text-slate-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}
