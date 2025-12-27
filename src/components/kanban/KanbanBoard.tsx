"use client";

import { useState, useEffect } from "react";
import {
    DndContext,
    DragOverlay,
    closestCorners,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import KanbanColumn from "./KanbanColumn";
import RequestCard from "./RequestCard";
import RequestDrawer from "./RequestDrawer";
import { useRouter } from "next/navigation";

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

const STAGES = [
    { id: "new", title: "New", color: "bg-blue-500" },
    { id: "in_progress", title: "In Progress", color: "bg-amber-500" },
    { id: "repaired", title: "Repaired", color: "bg-emerald-500" },
    { id: "scrap", title: "Scrap", color: "bg-slate-500" },
];

export default function KanbanBoard({ initialRequests }: { initialRequests: Request[] }) {
    const router = useRouter();
    const [requests, setRequests] = useState(initialRequests);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const activeRequest = activeId
        ? requests.find((r) => r.id === activeId)
        : null;

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeRequest = requests.find((r) => r.id === active.id);
        if (!activeRequest) return;

        // Determine destination stage
        let newStage = over.id as string;

        // If dropping onto another card, find that card's stage
        if (requests.some(r => r.id === over.id)) {
            const overRequest = requests.find(r => r.id === over.id);
            if (overRequest) {
                newStage = overRequest.stage;
            }
        }

        if (activeRequest.stage === newStage) return;

        // Optimistic update
        setRequests((prev) =>
            prev.map((r) =>
                r.id === active.id ? { ...r, stage: newStage } : r
            )
        );

        // Update in database
        try {
            await fetch(`/api/requests/${active.id}/stage`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ stage: newStage }),
            });
            router.refresh();
        } catch (error) {
            // Revert on error
            setRequests((prev) =>
                prev.map((r) =>
                    r.id === active.id ? { ...r, stage: activeRequest.stage } : r
                )
            );
        }
    };

    return (
        <>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="flex flex-col md:grid md:grid-cols-4 gap-6 overflow-x-auto pb-4 md:overflow-visible">
                    {STAGES.map((stage) => (
                        <div key={stage.id} className="min-w-[280px] md:min-w-0">
                            <KanbanColumn
                                id={stage.id}
                                title={stage.title}
                                requests={requests.filter((r) => r.stage === stage.id)}
                                onCardClick={setSelectedRequest}
                            />
                        </div>
                    ))}
                </div>

                <DragOverlay>
                    {activeRequest ? <RequestCard request={activeRequest} isDragging /> : null}
                </DragOverlay>
            </DndContext>

            <RequestDrawer
                isOpen={!!selectedRequest}
                request={selectedRequest}
                onClose={() => setSelectedRequest(null)}
            />
        </>
    );
}
