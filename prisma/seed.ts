import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // Clear existing data
    await prisma.maintenanceRequest.deleteMany();
    await prisma.equipment.deleteMany();
    await prisma.teamMember.deleteMany();
    await prisma.team.deleteMany();
    await prisma.equipmentCategory.deleteMany();

    // Create Equipment Categories
    const computers = await prisma.equipmentCategory.create({
        data: { name: "Computers" },
    });
    const monitors = await prisma.equipmentCategory.create({
        data: { name: "Monitors" },
    });
    const machinery = await prisma.equipmentCategory.create({
        data: { name: "Machinery" },
    });

    // Create Teams
    const itSupport = await prisma.team.create({
        data: { name: "IT Support" },
    });
    const mechanics = await prisma.team.create({
        data: { name: "Mechanics" },
    });
    const electricians = await prisma.team.create({
        data: { name: "Electricians" },
    });

    // Create Team Members
    const rajesh = await prisma.teamMember.create({
        data: {
            name: "Rajesh Kumar",
            email: "rajesh@company.com",
            teamId: itSupport.id,
        },
    });
    const priya = await prisma.teamMember.create({
        data: {
            name: "Priya Sharma",
            email: "priya@company.com",
            teamId: itSupport.id,
        },
    });
    const amit = await prisma.teamMember.create({
        data: {
            name: "Amit Singh",
            email: "amit@company.com",
            teamId: mechanics.id,
        },
    });
    const neha = await prisma.teamMember.create({
        data: {
            name: "Neha Gupta",
            email: "neha@company.com",
            teamId: electricians.id,
        },
    });

    // Create Equipment
    const laptop1 = await prisma.equipment.create({
        data: {
            name: "Acer Laptop",
            serialNumber: "LP/203/19281928",
            department: "Administration",
            location: "Building A, Floor 2",
            categoryId: computers.id,
            teamId: itSupport.id,
            technicianId: rajesh.id,
        },
    });
    const monitor1 = await prisma.equipment.create({
        data: {
            name: "Samsung Monitor 15\"",
            serialNumber: "MT/122/11112222",
            department: "Production",
            location: "Building B, Floor 1",
            categoryId: monitors.id,
            teamId: itSupport.id,
            technicianId: priya.id,
        },
    });
    const drill = await prisma.equipment.create({
        data: {
            name: "Industrial Drill Machine",
            serialNumber: "DR/001/55556666",
            department: "Production",
            location: "Workshop A",
            categoryId: machinery.id,
            teamId: mechanics.id,
            technicianId: amit.id,
        },
    });
    const cncMachine = await prisma.equipment.create({
        data: {
            name: "CNC Machine",
            serialNumber: "CNC/042/77778888",
            department: "Production",
            location: "Workshop B",
            categoryId: machinery.id,
            teamId: mechanics.id,
            technicianId: amit.id,
        },
    });

    // Create Maintenance Requests
    await prisma.maintenanceRequest.create({
        data: {
            subject: "Laptop not booting",
            description: "Laptop shows black screen on startup",
            type: "corrective",
            stage: "new",
            priority: 3,
            equipmentId: laptop1.id,
            teamId: itSupport.id,
        },
    });
    await prisma.maintenanceRequest.create({
        data: {
            subject: "Monitor flickering",
            description: "Screen flickers intermittently",
            type: "corrective",
            stage: "in_progress",
            priority: 2,
            equipmentId: monitor1.id,
            teamId: itSupport.id,
            technicianId: priya.id,
        },
    });
    await prisma.maintenanceRequest.create({
        data: {
            subject: "Drill bit replacement",
            description: "Scheduled replacement of drill bits",
            type: "preventive",
            stage: "new",
            priority: 1,
            scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
            equipmentId: drill.id,
            teamId: mechanics.id,
        },
    });
    await prisma.maintenanceRequest.create({
        data: {
            subject: "CNC calibration",
            description: "Monthly calibration checkup",
            type: "preventive",
            stage: "repaired",
            priority: 2,
            duration: 2.5,
            completedDate: new Date(),
            equipmentId: cncMachine.id,
            teamId: mechanics.id,
            technicianId: amit.id,
        },
    });
    await prisma.maintenanceRequest.create({
        data: {
            subject: "Overheating issue",
            description: "Machine overheats after 2 hours of operation",
            type: "corrective",
            stage: "in_progress",
            priority: 3,
            equipmentId: cncMachine.id,
            teamId: mechanics.id,
            technicianId: amit.id,
        },
    });

    console.log("Seed data created successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
