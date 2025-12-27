import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const equipment = await prisma.equipment.findMany({
        include: {
            requests: true
        }
    });

    console.log("--- EQUIPMENT STATUS CHECK ---");
    equipment.forEach(eq => {
        console.log(`Equipment: ${eq.name} (${eq.serialNumber})`);
        console.log(`Status: ${eq.isActive ? "ACTIVE" : "SCRAPPED/INACTIVE"}`);
        console.log("Requests:");
        eq.requests.forEach(r => {
            console.log(`  - ${r.subject}: ${r.stage}`);
        });
        console.log("-------------------");
    });
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
