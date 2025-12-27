"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Request {
    id: string;
    subject: string;
    type: string;
    scheduledDate: Date | null;
    equipment: { name: string };
    technician: { name: string } | null;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export default function CalendarView({ requests }: { requests: Request[] }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const router = useRouter();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const getRequestsForDay = (day: number) => {
        return requests.filter((r) => {
            if (!r.scheduledDate) return false;
            const date = new Date(r.scheduledDate);
            return (
                date.getFullYear() === year &&
                date.getMonth() === month &&
                date.getDate() === day
            );
        });
    };

    const handleDateClick = (day: number) => {
        if (!day) return;
        // Create ISO string for the specific date
        // Note: new Date(year, month, day) creates local time 00:00:00
        // We want YYYY-MM-DD
        const date = new Date(year, month, day);
        // Adjust for timezone offset to get correct YYYY-MM-DD local part
        const offset = date.getTimezoneOffset();
        const adjustedDate = new Date(date.getTime() - (offset * 60 * 1000));
        const dateStr = adjustedDate.toISOString().split('T')[0];

        router.push(`/maintenance/new?scheduledDate=${dateStr}&type=routine`);
    };

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-semibold text-white tracking-tight">{MONTHS[month]} {year}</h2>
                <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                    <div className="grid grid-cols-7 border-b border-zinc-800 bg-zinc-900/50">
                        {DAYS.map(day => (
                            <div key={day} className="py-3 text-center text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 bg-zinc-800 gap-[1px]">
                        {days.map((day, index) => (
                            <div
                                key={index}
                                onClick={() => day && handleDateClick(day)}
                                className={`min-h-[120px] p-2 bg-zinc-900 relative group transition-colors ${day ? 'cursor-pointer hover:bg-zinc-800/80 active:bg-zinc-800' : ''}`}
                            >
                                {day && (
                                    <>
                                        <div className="text-sm font-medium text-zinc-500 mb-2 group-hover:text-zinc-300 transition-colors flex justify-between">
                                            <span>{day}</span>
                                            <span className="opacity-0 group-hover:opacity-100 text-[10px] text-zinc-600 font-mono">+ ADD</span>
                                        </div>
                                        <div className="space-y-1">
                                            {getRequestsForDay(day).slice(0, 3).map(req => (
                                                <div key={req.id} className="text-[10px] truncate px-1.5 py-1 bg-zinc-800 text-zinc-300 rounded border border-zinc-700 hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-pointer">
                                                    {req.subject}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
