import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { stage } = await request.json();

        const validStages = ["new", "in_progress", "repaired", "scrap"];
        if (!validStages.includes(stage)) {
            return NextResponse.json(
                { error: "Invalid stage" },
                { status: 400 }
            );
        }

        // Update equipment status based on stage
        const requestData = await prisma.maintenanceRequest.findUnique({
            where: { id },
            select: { equipmentId: true },
        });

        if (requestData) {
            console.log(`Updating equipment ${requestData.equipmentId} status. New Stage: ${stage}`);
            const isActive = stage !== "scrap";
            await prisma.equipment.update({
                where: { id: requestData.equipmentId },
                data: { isActive },
            });
            console.log(`Equipment ${requestData.equipmentId} isActive set to: ${isActive}`);
        }

        const updated = await prisma.maintenanceRequest.update({
            where: { id },
            data: {
                stage,
                completedDate: stage === "repaired" ? new Date() : undefined,
            },
        });

        // Trigger revalidation for UI updates
        const { revalidatePath } = await import("next/cache");
        revalidatePath("/equipment");
        revalidatePath("/maintenance");
        revalidatePath(`/equipment/${updated.equipmentId}`);

        return NextResponse.json(updated);
    } catch (error) {
        console.error("Error updating request stage:", error);
        return NextResponse.json(
            { error: "Failed to update stage" },
            { status: 500 }
        );
    }
}
