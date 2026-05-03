"use client";
import React from 'react';
import Hero3D from '@/components/3d/Hero3D';
import { motion } from 'framer-motion';
import { Sparkles, Image as ImageIcon, Video, Wand2, Layout, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <Hero3D />
        
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-primary/30 mb-8"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-slate-200">Welcome to the Future of Creation</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-poppins mb-6 leading-tight"
          >
            Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Dreamer</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
          >
            Create, Edit, Grow, and Earn. The ultimate all-in-one AI-powered digital marketing and creative studio platform.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <Wand2 className="w-5 h-5" />
              Start Creating Free
            </button>
            <button className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-semibold text-lg transition-all duration-300">
              View Dashboard
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 relative z-10 bg-black/40 backdrop-blur-md">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">Powerful Tools</h2>
            <p className="text-slate-400">Everything you need in one place.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ImageIcon className="w-8 h-8 text-primary" />}
              title="Photo Editor"
              description="Professional AI-powered photo editing, background removal, and filters."
            />
            <FeatureCard 
              icon={<Video className="w-8 h-8 text-secondary" />}
              title="Video Editor"
              description="Timeline-based video editing, transitions, and AI auto-captions."
            />
            <FeatureCard 
              icon={<Wand2 className="w-8 h-8 text-accent" />}
              title="AI Generator"
              description="Generate stunning images, logos, and marketing copy with a prompt."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 rounded-2xl glass-dark border border-white/10 hover:border-primary/50 transition-colors group"
    >
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </motion.div>
  );
}
