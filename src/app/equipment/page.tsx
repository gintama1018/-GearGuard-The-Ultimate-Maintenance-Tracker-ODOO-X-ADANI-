import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Wrench, MapPin, Building, Monitor } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getEquipment() {
    return prisma.equipment.findMany({
        include: {
            category: true,
            team: true,
            technician: true,
            _count: {
                select: { requests: true },
            },
        },
        orderBy: { createdAt: "desc" },
    });
}

export default async function EquipmentPage() {
    const equipment = await getEquipment();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Equipment</h1>
                    <p className="text-zinc-400 mt-1">Manage company assets</p>
                </div>
                <Link
                    href="/equipment/new"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Add Equipment
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {equipment.map((item) => (
                    <Link
                        href={`/equipment/${item.id}`}
                        key={item.id}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                                <Monitor className="w-5 h-5 text-zinc-400 group-hover:text-white" />
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${item.isActive
                                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                                }`}>
                                {item.isActive ? "Active" : "Scrapped"}
                            </span>
                        </div>

                        <h3 className="text-lg font-bold text-zinc-100 mb-1 group-hover:text-white transition-colors tracking-tight">{item.name}</h3>
                        <p className="text-zinc-500 text-xs font-mono mb-4">{item.serialNumber}</p>

                        <div className="space-y-2 border-t border-zinc-800 pt-4">
                            <div className="flex items-center gap-2 text-sm text-zinc-400">
                                <Building className="w-4 h-4 text-zinc-600" />
                                <span>{item.department || "No Department"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-400">
                                <MapPin className="w-4 h-4 text-zinc-600" />
                                <span>{item.location || "No Location"}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
