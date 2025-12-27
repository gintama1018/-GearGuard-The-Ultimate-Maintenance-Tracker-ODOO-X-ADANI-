import { prisma } from "@/lib/prisma";
import DashboardClient from "@/components/dashboard/DashboardClient";

async function getDashboardStats() {
  const [
    criticalEquipment,
    totalTechnicians,
    newRequests,
    inProgressRequests,
    overdueRequests,
  ] = await Promise.all([
    prisma.equipment.count({
      where: { isActive: false },
    }),
    prisma.teamMember.count(),
    prisma.maintenanceRequest.count({
      where: { stage: "new" },
    }),
    prisma.maintenanceRequest.count({
      where: { stage: "in_progress" },
    }),
    prisma.maintenanceRequest.count({
      where: {
        stage: { in: ["new", "in_progress"] },
        scheduledDate: { lt: new Date() },
      },
    }),
  ]);

  return {
    criticalEquipment,
    totalTechnicians,
    newRequests,
    inProgressRequests,
    overdueRequests,
  };
}

async function getRecentRequests() {
  return prisma.maintenanceRequest.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      equipment: true,
      technician: true,
      team: true,
    },
  });
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  const recentRequests = await getRecentRequests();

  /* 
    Fetch Chart Data: Last 7 Days Activity
    Using JS Aggregation for portability and to avoid SQLite Date issues
  */
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const rawRequests = await prisma.maintenanceRequest.findMany({
    where: {
      createdAt: { gte: sevenDaysAgo }
    },
    select: {
      createdAt: true,
      stage: true
    }
  });

  // Init map with all days
  const daysMap = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const aggregated = daysMap.reduce((acc, day) => {
    acc[day] = { active: 0, completed: 0 };
    return acc;
  }, {} as Record<string, { active: number, completed: number }>);

  // Fill actual data
  rawRequests.forEach(req => {
    const dayName = daysMap[req.createdAt.getDay()];
    if (req.stage === 'repaired') {
      aggregated[dayName].completed++;
    } else if (['new', 'in_progress'].includes(req.stage)) {
      aggregated[dayName].active++;
    }
  });

  // Convert to Array for Recharts - Rolling 7 Day Window
  const chartData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayName = daysMap[d.getDay()];
    chartData.push({
      name: dayName,
      active: aggregated[dayName].active,
      completed: aggregated[dayName].completed
    });
  }

  return <DashboardClient stats={stats} recentRequests={recentRequests} chartData={chartData} />;
}
