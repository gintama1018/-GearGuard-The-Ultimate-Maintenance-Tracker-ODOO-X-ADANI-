"use client";

import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowUpRight, Clock, Layers, Activity } from "lucide-react";

import { useEffect, useState } from "react";

export default function DashboardClient({ stats, recentRequests, chartData }: any) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Delay render slightly to allow Framer Motion to settle layout
        // This prevents Recharts from measuring 0-width during animation
        const timer = setTimeout(() => {
            setMounted(true);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Use real data if available, otherwise fallback to empty structure to prevent crash
    const data = chartData || [
        { name: 'Mon', active: 0, completed: 0 },
        { name: 'Tue', active: 0, completed: 0 },
        { name: 'Wed', active: 0, completed: 0 },
        { name: 'Thu', active: 0, completed: 0 },
        { name: 'Fri', active: 0, completed: 0 },
        { name: 'Sat', active: 0, completed: 0 },
        { name: 'Sun', active: 0, completed: 0 },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            initial="hidden"
            animate="show"
            variants={container}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <motion.h1 variants={item} className="text-2xl font-bold text-white tracking-tight">Dashboard</motion.h1>
                <motion.div variants={item} className="text-sm text-zinc-500 font-medium bg-zinc-900/50 px-3 py-1 rounded-full border border-zinc-800">
                    Last 7 Days
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: "Efficiency", value: "94%", icon: ArrowUpRight, color: "from-emerald-500/20 to-emerald-500/5", iconColor: "text-emerald-500" },
                    { label: "Assets", value: stats.criticalEquipment, icon: Layers, color: "from-blue-500/20 to-blue-500/5", iconColor: "text-blue-500" },
                    { label: "Open Requests", value: stats.newRequests, icon: Clock, color: "from-amber-500/20 to-amber-500/5", iconColor: "text-amber-500" },
                    { label: "Total Tasks", value: "128", icon: Activity, color: "from-purple-500/20 to-purple-500/5", iconColor: "text-purple-500" }
                ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={i}
                            variants={item}
                            whileHover={{ y: -5, transition: { type: "spring", stiffness: 300 } }}
                            className="p-6 bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none opacity-50" />

                            <div className="flex items-start justify-between mb-4 relative z-10">
                                <div>
                                    <h3 className="text-sm font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors mb-1">{stat.label}</h3>
                                    <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
                                </div>
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center border border-white/5 shadow-inner`}>
                                    <Icon strokeWidth={1.5} className={`w-5 h-5 ${stat.iconColor}`} />
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div variants={item} className="md:col-span-2 bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800/60 p-6 min-w-0">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-white">Maintenance Activity</h3>
                            <p className="text-xs text-zinc-500 mt-1">Request volume over time</p>
                        </div>
                    </div>
                    {/* Recharts Fix: 300px minimal height container + debounce prevents race condition */}
                    <div className="h-[300px] w-full min-w-0">
                        {mounted && (
                            <ResponsiveContainer width="100%" height="100%" debounce={300}>
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={value => `${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '12px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="active" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorActive)" />
                                    <Area type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorCompleted)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </motion.div>

                <motion.div variants={item} className="bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800/60 overflow-hidden flex flex-col">
                    <div className="px-6 py-4 border-b border-zinc-800/60">
                        <h3 className="font-semibold text-white">Recent Activity</h3>
                    </div>
                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-zinc-900/80 text-zinc-500 uppercase text-[10px] font-bold tracking-wider">
                                <tr>
                                    <th className="px-6 py-3">Subject</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {recentRequests.map((req: any) => (
                                    <tr key={req.id} className="hover:bg-zinc-800/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-zinc-200 group-hover:text-white transition-colors">{req.subject}</div>
                                            <div className="text-[10px] text-zinc-500">{req.equipment.name}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={clsx(
                                                "capitalize text-[10px] font-bold px-2 py-1 rounded-full border",
                                                req.stage === 'new' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                                                    req.stage === 'in_progress' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                                        req.stage === 'repaired' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                            "bg-zinc-800 text-zinc-400 border-zinc-700"
                                            )}>
                                                {req.stage.replace('_', ' ')}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

// Added clsx import since I used it
import clsx from "clsx";
