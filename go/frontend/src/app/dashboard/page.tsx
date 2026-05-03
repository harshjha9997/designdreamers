import React from 'react';
import { Star, TrendingUp, Image as ImageIcon, Video } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, Creator!</h1>
          <p className="text-slate-400">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
          <Star className="text-yellow-400 w-5 h-5 fill-yellow-400" />
          <div>
            <div className="text-sm text-slate-400">Reward Points</div>
            <div className="font-bold text-lg">1,250 PTS</div>
          </div>
        </div>
      </header>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <QuickActionCard icon={<ImageIcon className="w-6 h-6" />} title="Edit Photo" color="from-purple-500 to-indigo-500" />
        <QuickActionCard icon={<Video className="w-6 h-6" />} title="Edit Video" color="from-blue-500 to-cyan-500" />
        <QuickActionCard icon={<TrendingUp className="w-6 h-6" />} title="Marketing Services" color="from-emerald-500 to-teal-500" />
        <QuickActionCard icon={<Star className="w-6 h-6" />} title="AI Tools" color="from-orange-500 to-pink-500" />
      </section>

      {/* Recent Projects & Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Projects */}
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-poppins">Recent Projects</h2>
            <button className="text-sm text-primary hover:text-white transition-colors">View All</button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProjectCard title="Cyberpunk City Poster" type="AI Image" time="2 hours ago" image="bg-[url('https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=400&auto=format&fit=crop')]" />
            <ProjectCard title="YouTube Vlog Ep. 4" type="Video" time="5 hours ago" image="bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400&auto=format&fit=crop')]" />
            <ProjectCard title="Agency Logo Concept" type="Design" time="Yesterday" image="bg-[url('https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=400&auto=format&fit=crop')]" />
            <ProjectCard title="Instagram Reel Draft" type="Video" time="2 days ago" image="bg-[url('https://images.unsplash.com/photo-1516280440502-3c407842e61a?q=80&w=400&auto=format&fit=crop')]" />
          </div>
        </section>

        {/* Analytics Mini-Dashboard */}
        <section>
          <h2 className="text-xl font-bold font-poppins mb-4">Weekly Stats</h2>
          <div className="glass-dark rounded-3xl border border-white/5 p-6 space-y-6">
            <StatRow label="Content Generated" value="42 items" trend="+12%" />
            <StatRow label="Profile Views" value="1.2k views" trend="+5%" />
            <StatRow label="Community Likes" value="340 likes" trend="+18%" />
            
            <div className="pt-4 border-t border-white/5">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Storage Used</span>
                <span className="text-white font-medium">4.2 GB / 15 GB</span>
              </div>
              <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-accent h-full" style={{ width: '28%' }}></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, color }: { icon: React.ReactNode, title: string, color: string }) {
  return (
    <button className="relative group overflow-hidden rounded-2xl p-6 text-left glass-dark border border-white/5 hover:border-white/20 transition-all">
      <div className={`absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity bg-gradient-to-br ${color}`} />
      <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${color} text-white shadow-lg`}>
        {icon}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
    </button>
  );
}

function ProjectCard({ title, type, time, image }: { title: string, type: string, time: string, image: string }) {
  return (
    <div className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-primary/50 transition-all">
      {/* Background Image Placeholder */}
      <div className={`absolute inset-0 bg-cover bg-center ${image} opacity-60 group-hover:opacity-80 transition-opacity`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent" />
      
      <div className="absolute bottom-0 left-0 p-4 w-full">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold tracking-wider text-accent uppercase px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-md">
            {type}
          </span>
          <span className="text-xs text-slate-400">{time}</span>
        </div>
        <h3 className="font-semibold text-white truncate">{title}</h3>
      </div>
    </div>
  );
}

function StatRow({ label, value, trend }: { label: string, value: string, trend: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400">{label}</span>
      <div className="text-right">
        <div className="font-semibold text-white">{value}</div>
        <div className="text-xs text-emerald-400 font-medium">{trend} this week</div>
      </div>
    </div>
  );
}
