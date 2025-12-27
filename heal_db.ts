import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const equipment = await prisma.equipment.findMany({
        include: {
            requests: {
                orderBy: { createdAt: 'desc' },
                take: 1
            }
        }
    });

    console.log("--- HEALING DATABASE STATUS ---");
    for (const eq of equipment) {
        // Default to active if no requests
        let shouldBeActive = true;
        let lastStage = "none";

        if (eq.requests.length > 0) {
            const lastRequest = eq.requests[0];
            lastStage = lastRequest.stage;
            if (lastRequest.stage === 'scrap') {
                shouldBeActive = false;
            }
        }

        if (eq.isActive !== shouldBeActive) {
            console.log(`MISMATCH FOUND: ${eq.name}`);
            console.log(`  Current Status: ${eq.isActive ? "ACTIVE" : "INACTIVE"}`);
            console.log(`  Latest Request Stage: ${lastStage}`);
            console.log(`  -> FIXING to ${shouldBeActive ? "ACTIVE" : "INACTIVE"}...`);

            await prisma.equipment.update({
                where: { id: eq.id },
                data: { isActive: shouldBeActive }
            });
            console.log("  -> FIXED.");
        } else {
            console.log(`OK: ${eq.name} is correctly ${eq.isActive ? "Active" : "Inactive"} (Stage: ${lastStage})`);
        }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
