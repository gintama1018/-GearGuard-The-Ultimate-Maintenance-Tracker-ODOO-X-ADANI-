import { prisma } from "@/lib/prisma";
import NewRequestForm from "@/components/maintenance/NewRequestForm";

export default async function NewRequestPage() {
    // Fetch equipment with relations for the smart auto-fill UI
    const equipmentList = await prisma.equipment.findMany({
        include: {
            team: true,
            technician: true
        }
    });

    return <NewRequestForm equipmentList={equipmentList} />;
}
