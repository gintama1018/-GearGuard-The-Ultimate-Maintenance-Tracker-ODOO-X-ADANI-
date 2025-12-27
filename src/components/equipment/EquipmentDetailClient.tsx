"use client";

import { ArrowLeft, Wrench, Building, MapPin, User, Activity } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function EquipmentDetailClient({ equipment }: { equipment: any }) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            <motion.div variants={item} className="flex items-center gap-4">
                <Link href="/equipment" className="p-2.5 hover:bg-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors border border-transparent hover:border-zinc-700">
                    <ArrowLeft strokeWidth={1.5} className="w-5 h-5" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-white tracking-tight">{equipment.name}</h1>
                    <p className="text-zinc-500 text-sm font-mono tracking-wide">Serial: {equipment.serialNumber}</p>
                </div>
                <Link
                    href={`/maintenance?equipmentId=${equipment.id}`}
                    className="flex items-center gap-3 px-5 py-3 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl shadow-lg shadow-black/20 hover:bg-zinc-800 transition-colors group"
                >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                        <Wrench strokeWidth={1.5} className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                        <span className="block text-xl font-bold text-white leading-none">
                            {equipment.requests.filter((r: any) => r.stage !== 'repaired').length}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider group-hover:text-zinc-400">Maintenance</span>
                    </div>
                </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={item} className="bg-zinc-900/40 backdrop-blur-sm p-8 rounded-2xl border border-zinc-800/60 shadow-sm space-y-8">
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider border-b border-zinc-800/60 pb-4 flex items-center gap-2">
                        <Activity strokeWidth={1.5} className="w-4 h-4" />
                        General Information
                    </h3>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-2">Category</label>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
                                    <Activity strokeWidth={1.5} className="w-4 h-4 text-zinc-400" />
                                </div>
                                <span className="text-sm font-medium text-zinc-200">{equipment.category.name}</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-2">Location</label>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
                                    <MapPin strokeWidth={1.5} className="w-4 h-4 text-zinc-400" />
                                </div>
                                <span className="text-sm font-medium text-zinc-200">{equipment.location || "-"}</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-2">Technician</label>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
                                    <User strokeWidth={1.5} className="w-4 h-4 text-zinc-400" />
                                </div>
                                <span className="text-sm font-medium text-zinc-200">{equipment.technician?.name || "Unassigned"}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div variants={item} className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center">
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Maintenance History</h3>
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-zinc-900/50 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-3">Subject</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {equipment.requests.map((r: any) => (
                                <tr key={r.id} className="hover:bg-zinc-800/30 transition-colors">
                                    <td className="px-6 py-3 text-zinc-300">{r.subject}</td>
                                    <td className="px-6 py-3">
                                        <span className="bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded text-[10px] uppercase tracking-wide border border-zinc-700">
                                            {r.stage.replace('_', ' ')}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {equipment.requests.length === 0 && (
                                <tr><td colSpan={2} className="px-6 py-8 text-center text-zinc-600 text-sm">No requests found</td></tr>
                            )}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </motion.div>
    );
}
