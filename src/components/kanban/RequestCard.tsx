"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, User } from "lucide-react";
import clsx from "clsx";

interface Request {
    id: string;
    subject: string;
    equipment: { name: string; category: { name: string } };
    technician: { name: string } | null;
    scheduledDate: Date | null;
    priority: number;
    type: string;
}

export default function RequestCard({
    request,
    isDragging = false,
    onClick,
}: {
    request: Request;
    isDragging?: boolean;
    onClick?: () => void;
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: request.id });

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1, // Make drag placeholder more transparent
    };

    const isOverdue = request.scheduledDate && new Date(request.scheduledDate) < new Date() && request.type !== 'repaired';

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={onClick}
            className={clsx(
                "bg-zinc-900 p-4 rounded-xl border transition-all cursor-grab active:cursor-grabbing group select-none relative overflow-hidden",
                isDragging ? "opacity-50 rotate-2 scale-105 shadow-2xl z-50 ring-1 ring-white/10" : "opacity-100",
                isOverdue ? "border-l-4 border-l-red-500 border-y-zinc-800 border-r-zinc-800 hover:border-r-red-500/50" : "border-zinc-800 hover:border-zinc-700 hover:shadow-lg hover:shadow-black/20"
            )}
        >
            {isOverdue && (
                <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-bl-lg shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            )}

            <div className="flex justify-between items-start mb-3">
                <span className={`w-1.5 h-1.5 rounded-full ring-1 ring-offset-2 ring-offset-zinc-900 ${request.priority === 3 ? 'bg-red-500 ring-red-500/20' : 'bg-blue-500 ring-blue-500/20'}`} />
                <span className="text-[10px] text-zinc-600 font-mono tracking-wider">#{request.id.slice(-4)}</span>
            </div>

            <p className="font-medium text-zinc-200 text-sm mb-1 leading-snug group-hover:text-white transition-colors line-clamp-2">{request.subject}</p>
            <p className="text-xs text-zinc-500 mb-4 font-medium tracking-wide">{request.equipment.name}</p>

            {request.scheduledDate && (
                <div className={`text-[10px] mb-3 flex items-center gap-1.5 ${isOverdue ? 'text-red-400 font-medium' : 'text-zinc-500'}`}>
                    <Calendar className="w-3 h-3" />
                    {new Date(request.scheduledDate).toLocaleDateString()}
                </div>
            )}

            <div className="flex items-center justify-between border-t border-zinc-800 pt-3 mt-auto">
                <div className="flex items-center gap-2 text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors">
                    <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center">
                        <User className="w-3 h-3 text-zinc-400" />
                    </div>
                    <span>{request.technician?.name || "Unassigned"}</span>
                </div>
            </div>
        </div>
    );
}
