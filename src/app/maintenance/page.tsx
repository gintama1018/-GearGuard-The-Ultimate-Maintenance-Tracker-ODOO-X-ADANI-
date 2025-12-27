import { prisma } from "@/lib/prisma";
import KanbanBoard from "@/components/kanban/KanbanBoard";

async function getRequests(equipmentId?: string) {
    const where = equipmentId ? { equipmentId } : {};
    return prisma.maintenanceRequest.findMany({
        where,
        include: {
            equipment: {
                include: { category: true }
            },
            technician: true,
            team: true,
        },
        orderBy: { createdAt: "desc" },
    });
}

export default async function MaintenancePage({
    searchParams,
}: {
    searchParams: Promise<{ equipmentId?: string }>;
}) {
    const params = await searchParams;
    const requests = await getRequests(params.equipmentId);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        {params.equipmentId ? "Equipment History" : "Maintenance Requests"}
                    </h1>
                    <p className="text-zinc-400 mt-1">
                        {params.equipmentId ? "Filtered view for selected equipment" : "Drag and drop to update request stages"}
                    </p>
                </div>
                <div className="flex gap-4">
                    {params.equipmentId && (
                        <a href="/maintenance" className="px-4 py-2 border border-zinc-700 text-zinc-300 hover:text-white rounded-lg font-medium transition-colors">
                            Clear Filter
                        </a>
                    )}
                    <a href="/maintenance/new" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                        New Request
                    </a>
                </div>
            </div>

            <KanbanBoard initialRequests={requests} />
        </div>
    );
}
