"use client";
import React from 'react';
import { TrendingUp, Megaphone, Search, Code, ShoppingCart, MessageCircle } from 'lucide-react';

export default function MarketingServicesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2 font-poppins flex items-center gap-3">
          <TrendingUp className="text-emerald-500" /> Digital Marketing Services
        </h1>
        <p className="text-slate-400">Hire our expert team to grow your brand, manage ads, and build your digital presence.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard 
          icon={<Megaphone />} 
          title="Social Media Management" 
          desc="Full-scale Instagram, Facebook, and TikTok management. Content creation and scheduling." 
          price="Starts at $299/mo" 
        />
        <ServiceCard 
          icon={<Search />} 
          title="SEO Services" 
          desc="Rank #1 on Google. On-page, off-page, and technical SEO optimization for your website." 
          price="Starts at $499/mo" 
        />
        <ServiceCard 
          icon={<Code />} 
          title="Website Development" 
          desc="Custom, high-conversion modern websites using Next.js and Tailwind CSS." 
          price="Starts at $999" 
        />
        <ServiceCard 
          icon={<ShoppingCart />} 
          title="E-commerce Solutions" 
          desc="Shopify or custom E-commerce development with payment gateway integration." 
          price="Starts at $1499" 
        />
        <ServiceCard 
          icon={<TrendingUp />} 
          title="Paid Advertising (PPC)" 
          desc="High ROI Google Ads and Meta Ads campaigns managed by experts." 
          price="15% of Ad Spend" 
        />
      </div>

      {/* Contact Banner */}
      <div className="mt-12 glass-dark rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
        <div>
          <h2 className="text-2xl font-bold mb-2">Need a custom plan?</h2>
          <p className="text-slate-400">Talk to our experts today and get a personalized strategy.</p>
        </div>
        <button className="mt-4 md:mt-0 px-8 py-4 rounded-xl bg-emerald-500 text-white font-semibold flex items-center gap-2 hover:bg-emerald-600 transition-colors">
          <MessageCircle /> Chat on WhatsApp
        </button>
      </div>
    </div>
  );
}

function ServiceCard({ icon, title, desc, price }: { icon: React.ReactNode, title: string, desc: string, price: string }) {
  return (
    <div className="p-6 rounded-2xl glass-dark border border-white/5 hover:border-emerald-500/50 transition-all flex flex-col">
      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2 text-white">{title}</h3>
      <p className="text-slate-400 text-sm flex-1 mb-6">{desc}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <span className="font-bold text-emerald-400">{price}</span>
        <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors">
          Order Now
        </button>
      </div>
    </div>
  );
}
