import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User, Monitor, Wrench, Mail } from "lucide-react";

export default async function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const team = await prisma.team.findUnique({
        where: { id },
        include: {
            members: true,
            equipment: {
                include: { category: true }
            },
            requests: {
                where: { stage: { not: "repaired" } },
                orderBy: { priority: "desc" }
            }
        }
    });

    if (!team) notFound();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/teams" className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">{team.name}</h1>
                    <p className="text-zinc-400 text-sm">Team Details & Assignments</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <User className="w-5 h-5 text-blue-500" />
                        </div>
                        <span className="text-zinc-400 text-sm font-medium">Members</span>
                    </div>
                    <p className="text-2xl font-bold text-white pl-1">{team.members.length}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <Monitor className="w-5 h-5 text-purple-500" />
                        </div>
                        <span className="text-zinc-400 text-sm font-medium">Equipment Assigned</span>
                    </div>
                    <p className="text-2xl font-bold text-white pl-1">{team.equipment.length}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-amber-500/10 rounded-lg">
                            <Wrench className="w-5 h-5 text-amber-500" />
                        </div>
                        <span className="text-zinc-400 text-sm font-medium">Active Tasks</span>
                    </div>
                    <p className="text-2xl font-bold text-white pl-1">{team.requests.length}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Members List */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Team Members</h2>
                    <div className="grid gap-3">
                        {team.members.map(member => (
                            <div key={member.id} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center justify-between group hover:border-zinc-700 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{member.name}</p>
                                        <p className="text-xs text-zinc-500 flex items-center gap-1">
                                            <Mail className="w-3 h-3" />
                                            {member.email}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Assigned Equipment */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Assigned Equipment</h2>
                    <div className="grid gap-3">
                        {team.equipment.length === 0 ? (
                            <p className="text-zinc-500 text-sm italic">No equipment assigned directly to this team.</p>
                        ) : (
                            team.equipment.map(eq => (
                                <Link href={`/equipment/${eq.id}`} key={eq.id} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center justify-between hover:bg-zinc-900 transition-all">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400">
                                            <Monitor className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-white text-sm">{eq.name}</p>
                                            <p className="text-xs text-zinc-500">{eq.category.name}</p>
                                        </div>
                                    </div>
                                    <div className={`w-2 h-2 rounded-full ${eq.isActive ? "bg-emerald-500" : "bg-red-500"}`} />
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
