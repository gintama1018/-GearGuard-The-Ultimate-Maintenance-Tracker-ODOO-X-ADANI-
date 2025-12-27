import { prisma } from "@/lib/prisma";
import { createEquipment } from "@/app/actions";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewEquipmentPage() {
    const categories = await prisma.equipmentCategory.findMany();

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link href="/equipment" className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-2xl font-bold text-white">Add New Equipment</h1>
            </div>

            <form action={createEquipment} className="space-y-6 bg-zinc-900/50 p-8 rounded-xl border border-zinc-800 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Name</label>
                        <input
                            name="name"
                            required
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="e.g. CNC Lathe"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Serial Number</label>
                        <input
                            name="serialNumber"
                            required
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="e.g. SN-2024-001"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Category</label>
                        <select
                            name="categoryId"
                            required
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        >
                            <option value="">Select Category...</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Location</label>
                        <input
                            name="location"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="e.g. Workshop B"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Initial Status</label>
                    <select
                        name="status"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    >
                        <option value="active">Active</option>
                        <option value="scrapped">Scrapped</option>
                    </select>
                </div>

                <div className="pt-4 flex justify-end gap-4">
                    <Link href="/equipment" className="px-4 py-2 text-zinc-400 hover:text-white transition-colors">
                        Cancel
                    </Link>
                    <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
                        Create Equipment
                    </button>
                </div>
            </form>
        </div>
    );
}
