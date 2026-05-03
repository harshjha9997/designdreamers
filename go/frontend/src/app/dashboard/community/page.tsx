"use client";
import React from 'react';
import { Users, Heart, MessageSquare, Share2, Award } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 font-poppins flex items-center gap-3">
            <Users className="text-pink-500" /> Dream Hub
          </h1>
          <p className="text-slate-400">Connect, share your designs, and get inspired by the community.</p>
        </div>
        <button className="px-6 py-2 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600 transition-colors">
          Share Project
        </button>
      </header>

      {/* Trending Challenges */}
      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
        <ChallengeCard title="#CyberpunkEdit" prize="1000 PTS" />
        <ChallengeCard title="#MinimalistLogo" prize="500 PTS" />
        <ChallengeCard title="#NeonVibes" prize="750 PTS" />
      </div>

      {/* Feed */}
      <div className="space-y-6">
        <PostCard 
          author="Alex Designer" 
          time="2 hours ago" 
          content="Just created this futuristic UI using the new AI image generator and Photo Editor tools. What do you guys think?"
          likes={245}
          comments={18}
          image="bg-[url('https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop')]"
        />
        <PostCard 
          author="Sarah Creatives" 
          time="5 hours ago" 
          content="Loving the new video timeline features! Edited my entire vlog here today."
          likes={89}
          comments={5}
          image="bg-[url('https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop')]"
        />
        <PostCard 
          author="Neon Punk" 
          time="1 day ago" 
          content="My submission for the #CyberpunkEdit challenge! AI tools are wild. 🚀"
          likes={512}
          comments={42}
          image="bg-[url('https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop')]"
        />
      </div>
    </div>
  );
}

function ChallengeCard({ title, prize }: { title: string, prize: string }) {
  return (
    <div className="min-w-[250px] p-4 rounded-2xl bg-gradient-to-br from-pink-500/10 to-orange-500/10 border border-pink-500/20">
      <div className="flex items-center gap-2 text-pink-400 mb-2">
        <Award size={16} /> <span className="text-xs font-bold uppercase tracking-wider">Active Challenge</span>
      </div>
      <h3 className="font-bold text-lg text-white mb-1">{title}</h3>
      <p className="text-sm text-slate-400">Prize: {prize}</p>
    </div>
  );
}

function PostCard({ author, time, content, likes, comments, image }: { author: string, time: string, content: string, likes: number, comments: number, image?: string }) {
  return (
    <div className="p-6 rounded-2xl glass-dark border border-white/5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 shadow-md" />
        <div>
          <h4 className="font-bold text-white leading-tight">{author}</h4>
          <span className="text-xs text-slate-500">{time}</span>
        </div>
      </div>
      <p className="text-slate-300 mb-4">{content}</p>
      
      {image && (
        <div className={`w-full h-80 rounded-xl bg-cover bg-center border border-white/10 mb-4 shadow-xl ${image}`} />
      )}

      <div className="flex items-center gap-6 pt-4 border-t border-white/5">
        <button className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors">
          <Heart size={18} /> {likes}
        </button>
        <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <MessageSquare size={18} /> {comments}
        </button>
        <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <Share2 size={18} /> Share
        </button>
      </div>
    </div>
  );
}
