"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createMaintenanceRequest(formData: FormData) {
    const subject = formData.get("subject") as string;
    const description = formData.get("description") as string;
    const equipmentId = formData.get("equipmentId") as string;
    const priority = parseInt(formData.get("priority") as string);
    const type = formData.get("type") as string;
    const dateStr = formData.get("scheduledDate") as string;
    const scheduledDate = dateStr ? new Date(dateStr) : undefined;

    // 1. Fetch Equipment Details for Auto-Logic
    const equipment = await prisma.equipment.findUnique({
        where: { id: equipmentId },
        select: { teamId: true, technicianId: true }
    });

    await prisma.maintenanceRequest.create({
        data: {
            subject,
            description,
            equipmentId,
            priority,
            type,
            scheduledDate,
            stage: "new",
            // 2. Auto-Assign Team & Technician based on Equipment defaults
            teamId: equipment?.teamId,
            technicianId: equipment?.technicianId
        },
    });

    revalidatePath("/maintenance");
    redirect("/maintenance");
}

export async function createEquipment(formData: FormData) {
    const name = formData.get("name") as string;
    const serialNumber = formData.get("serialNumber") as string;
    const categoryId = formData.get("categoryId") as string;
    const location = formData.get("location") as string;
    const status = formData.get("status") as string;

    await prisma.equipment.create({
        data: {
            name,
            serialNumber,
            categoryId,
            location,
            isActive: status === 'active',
        },
    });

    revalidatePath("/equipment");
    redirect("/equipment");
}

export async function createTeamMember(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const teamId = formData.get("teamId") as string;

    await prisma.teamMember.create({
        data: {
            name,
            email,
            teamId,
        },
    });

    revalidatePath("/teams");
    redirect("/teams");
}
