"use client";
import React from 'react';
import { Shield, Users, Activity, DollarSign, Settings } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 font-poppins flex items-center gap-3 text-red-500">
            <Shield /> Admin Control Panel
          </h1>
          <p className="text-slate-400">Manage users, revenue, and platform settings.</p>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard icon={<Users />} title="Total Users" value="12,450" change="+15%" />
        <StatCard icon={<Activity />} title="Active Projects" value="4,231" change="+5%" />
        <StatCard icon={<DollarSign />} title="MRR" value="$45,200" change="+22%" />
        <StatCard icon={<Shield />} title="Reports" value="12" change="-2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Users */}
        <div className="lg:col-span-2 glass-dark rounded-2xl border border-white/5 p-6">
          <h2 className="text-xl font-bold mb-4">Recent Registrations</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400 border-b border-white/10">
                <tr>
                  <th className="pb-3">User</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Plan</th>
                  <th className="pb-3">Joined</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1,2,3,4].map((i) => (
                  <tr key={i}>
                    <td className="py-3 font-medium text-white">John Doe {i}</td>
                    <td className="py-3 text-slate-400">john{i}@example.com</td>
                    <td className="py-3"><span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs">Premium</span></td>
                    <td className="py-3 text-slate-400">Today</td>
                    <td className="py-3"><button className="text-xs text-red-400 hover:text-red-300">Ban</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Settings */}
        <div className="glass-dark rounded-2xl border border-white/5 p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Settings size={20}/> Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-colors">
              <div className="font-semibold text-white">Send Push Notification</div>
              <div className="text-xs text-slate-400">Broadcast to all users</div>
            </button>
            <button className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-colors">
              <div className="font-semibold text-white">Upload Template</div>
              <div className="text-xs text-slate-400">Add to marketplace</div>
            </button>
            <button className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-colors">
              <div className="font-semibold text-white">Manage Rewards</div>
              <div className="text-xs text-slate-400">Adjust point values</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, change }: { icon: React.ReactNode, title: string, value: string, change: string }) {
  const isPositive = change.startsWith('+');
  return (
    <div className="p-6 rounded-2xl glass-dark border border-white/5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-slate-400">{icon}</div>
        <div className={`text-xs font-bold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>{change}</div>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-slate-400">{title}</div>
    </div>
  );
}
