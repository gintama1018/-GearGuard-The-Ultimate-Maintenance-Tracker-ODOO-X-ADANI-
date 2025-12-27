"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import RequestCard from "./RequestCard";
import { MoreHorizontal } from "lucide-react";

interface Request {
    id: string;
    subject: string;
    description: string | null;
    type: string;
    stage: string;
    priority: number;
    scheduledDate: Date | null;
    equipment: {
        name: string;
        category: { name: string };
    };
    technician: { name: string } | null;
    team: { name: string } | null;
}

interface KanbanColumnProps {
    id: string;
    title: string;
    requests: Request[];
    onCardClick: (request: Request) => void;
}

export default function KanbanColumn({ id, title, requests, onCardClick }: KanbanColumnProps) {
    const { setNodeRef } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className="flex flex-col h-full min-h-[calc(100vh-12rem)] bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50"
        >
            <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-medium text-zinc-400 text-sm tracking-wide">{title}</h3>
                <span className="text-[10px] font-mono text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full border border-zinc-700">{requests.length}</span>
            </div>

            <div className="flex-1 space-y-3">
                <SortableContext items={requests.map((r) => r.id)} strategy={verticalListSortingStrategy}>
                    {requests.map((request) => (
                        <RequestCard
                            key={request.id}
                            request={request}
                            onClick={() => onCardClick(request)}
                        />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
}
