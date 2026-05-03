import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 glass-dark border-b border-white/5 transition-all duration-300">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">
            D
          </div>
          <span className="font-poppins font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            Design Dreamer
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-300">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#ai-tools" className="hover:text-white transition-colors">AI Tools</Link>
          <Link href="#community" className="hover:text-white transition-colors">Community</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:block px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors">
            Login
          </button>
          <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-200">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
