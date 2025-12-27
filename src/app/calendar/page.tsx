import { prisma } from "@/lib/prisma";
import CalendarView from "@/components/calendar/CalendarView";

async function getScheduledRequests() {
    return prisma.maintenanceRequest.findMany({
        where: {
            scheduledDate: { not: null },
        },
        include: {
            equipment: true,
            technician: true,
        },
        orderBy: { scheduledDate: "asc" },
    });
}

export default async function CalendarPage() {
    const requests = await getScheduledRequests();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Maintenance Calendar</h1>
                <p className="text-slate-400 mt-1">View scheduled maintenance requests</p>
            </div>

            <CalendarView requests={requests} />
        </div>
    );
}
