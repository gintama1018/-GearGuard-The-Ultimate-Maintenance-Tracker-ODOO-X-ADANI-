import { prisma } from "@/lib/prisma";
import { createTeamMember } from "@/app/actions";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewTeamMemberPage() {
    const teams = await prisma.team.findMany();

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link href="/teams" className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-2xl font-bold text-white">Add Team Member</h1>
            </div>

            <form action={createTeamMember} className="space-y-6 bg-zinc-900/50 p-8 rounded-xl border border-zinc-800 backdrop-blur-sm">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Full Name</label>
                    <input
                        name="name"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        placeholder="e.g. Rajesh Kumar"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        placeholder="e.g. rajesh@gearguard.com"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Assign to Team</label>
                    <select
                        name="teamId"
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    >
                        <option value="">Select Team...</option>
                        {teams.map((team) => (
                            <option key={team.id} value={team.id}>{team.name}</option>
                        ))}
                    </select>
                </div>

                <div className="pt-4 flex justify-end gap-4">
                    <Link href="/teams" className="px-4 py-2 text-zinc-400 hover:text-white transition-colors">
                        Cancel
                    </Link>
                    <button type="submit" className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                        Add Member
                    </button>
                </div>
            </form>
        </div>
    );
}
