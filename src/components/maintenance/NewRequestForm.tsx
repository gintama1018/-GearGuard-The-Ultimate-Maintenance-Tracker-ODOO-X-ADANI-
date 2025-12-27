"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createMaintenanceRequest } from "@/app/actions";

interface Equipment {
    id: string;
    name: string;
    serialNumber: string;
    teamId: string | null;
    technicianId: string | null;
    team: { name: string } | null;
    technician: { name: string } | null;
}

export default function NewRequestForm({ equipmentList }: { equipmentList: Equipment[] }) {
    const searchParams = useSearchParams();
    const defaultDate = searchParams.get("scheduledDate") || "";
    const defaultType = searchParams.get("type") || "breakdown";

    // UI State for visible auto-filled values
    const [assignedTeam, setAssignedTeam] = useState<string>("");
    const [assignedTech, setAssignedTech] = useState<string>("");

    const handleEquipmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const eqId = e.target.value;
        const eq = equipmentList.find(item => item.id === eqId);

        if (eq) {
            setAssignedTeam(eq.team?.name || "Unassigned");
            setAssignedTech(eq.technician?.name || "Unassigned");
        } else {
            setAssignedTeam("");
            setAssignedTech("");
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link href="/maintenance" className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-2xl font-bold text-white">New Maintenance Request</h1>
            </div>

            <form action={createMaintenanceRequest} className="space-y-6 bg-zinc-900/50 p-8 rounded-xl border border-zinc-800 backdrop-blur-sm">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Subject</label>
                    <input
                        name="subject"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        placeholder="e.g. Conveyor Belt Stuck"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Equipment</label>
                        <select
                            name="equipmentId"
                            required
                            onChange={handleEquipmentChange}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        >
                            <option value="">Select Equipment...</option>
                            {equipmentList.map((eq) => (
                                <option key={eq.id} value={eq.id}>{eq.name} ({eq.serialNumber})</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Type</label>
                        <select
                            name="type"
                            required
                            defaultValue={defaultType}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        >
                            <option value="breakdown">Breakdown</option>
                            <option value="routine">Routine Checkup</option>
                            <option value="repair">Repair</option>
                        </select>
                    </div>
                </div>

                {/* Auto-filled Info Display (Visual Only) */}
                <div className="grid grid-cols-2 gap-6 bg-zinc-800/50 p-4 rounded-lg border border-zinc-700/50">
                    <div>
                        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Assigned Team</span>
                        <div className="text-sm text-zinc-200 font-medium h-5 transition-all duration-300 ease-in-out">
                            {assignedTeam ? (
                                <span className="animate-in fade-in slide-in-from-bottom-1 duration-300 block text-indigo-400 font-semibold">
                                    {assignedTeam}
                                </span>
                            ) : (
                                <span className="text-zinc-600 italic">Auto-calculated...</span>
                            )}
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Default Technician</span>
                        <div className="text-sm text-zinc-200 font-medium h-5 transition-all duration-300 ease-in-out">
                            {assignedTech ? (
                                <span className="animate-in fade-in slide-in-from-bottom-1 duration-300 block text-indigo-400 font-semibold">
                                    {assignedTech}
                                </span>
                            ) : (
                                <span className="text-zinc-600 italic">Auto-calculated...</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Priority (1-5)</label>
                    <input
                        type="number"
                        name="priority"
                        min="1"
                        max="5"
                        defaultValue="3"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Scheduled Date (Optional)</label>
                    <input
                        type="date"
                        name="scheduledDate"
                        defaultValue={defaultDate}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Description</label>
                    <textarea
                        name="description"
                        required
                        rows={4}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                        placeholder="Describe the issue in detail..."
                    />
                </div>

                <div className="pt-4 flex justify-end gap-4">
                    <Link href="/maintenance" className="px-4 py-2 text-zinc-400 hover:text-white transition-colors">
                        Cancel
                    </Link>
                    <button type="submit" className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                        Create Request
                    </button>
                </div>
            </form>
        </div>
    );
}
