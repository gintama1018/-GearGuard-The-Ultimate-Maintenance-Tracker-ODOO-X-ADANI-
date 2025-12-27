import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Users, User } from "lucide-react";

async function getTeams() {
    return prisma.team.findMany({
        include: {
            members: true,
            _count: {
                select: { equipment: true, requests: true },
            },
        },
        orderBy: { name: "asc" },
    });
}

export default async function TeamsPage() {
    const teams = await getTeams();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Teams</h1>
                    <p className="text-zinc-400 mt-1">Manage maintenance squads and members</p>
                </div>
                <Link
                    href="/teams/new"
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    New Member
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                    <Link
                        href={`/teams/${team.id}`}
                        key={team.id}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm hover:border-zinc-700 transition-colors group block"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700 group-hover:bg-zinc-700 transition-colors">
                                <Users className="w-6 h-6 text-zinc-400 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white tracking-tight">{team.name}</h3>
                                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">{team.members.length} MEMBERS</p>
                            </div>
                        </div>

                        {/* Team Members */}
                        <div className="space-y-3 mb-6">
                            {team.members.slice(0, 3).map((member) => (
                                <div key={member.id} className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700">
                                        <User className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-zinc-200 text-sm font-medium truncate">{member.name}</p>
                                        <p className="text-zinc-500 text-xs truncate">{member.email}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="flex gap-4 pt-4 border-t border-zinc-800">
                            <div className="flex-1">
                                <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold mb-1">Equipment</p>
                                <p className="text-xl font-bold text-white">{team._count.equipment}</p>
                            </div>
                            <div className="flex-1">
                                <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold mb-1">Requests</p>
                                <p className="text-xl font-bold text-white">{team._count.requests}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
