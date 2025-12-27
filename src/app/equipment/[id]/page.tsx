import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EquipmentDetailClient from "@/components/equipment/EquipmentDetailClient";

async function getEquipment(id: string) {
    const equipment = await prisma.equipment.findUnique({
        where: { id },
        include: {
            category: true,
            team: true,
            technician: true,
            requests: {
                include: {
                    technician: true,
                },
                orderBy: { createdAt: "desc" },
            },
        },
    });

    if (!equipment) notFound();
    return equipment;
}

export default async function EquipmentDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const equipment = await getEquipment(id);

    return <EquipmentDetailClient equipment={equipment} />;
}
