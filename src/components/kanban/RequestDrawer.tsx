"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, AlertCircle, Briefcase } from "lucide-react";
import clsx from "clsx";

interface RequestDrawerProps {
    request: any; // Using any for flexibility based on KanbanBoard's request type
    isOpen: boolean;
    onClose: () => void;
}

export default function RequestDrawer({ request, isOpen, onClose }: RequestDrawerProps) {
    if (!request) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-zinc-900 border-l border-zinc-800 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
                            <h2 className="text-lg font-semibold text-white">Request Details</h2>
                            <button
                                onClick={onClose}
                                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Header Info */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className={clsx(
                                        "px-2.5 py-1 rounded-full text-xs font-bold border",
                                        request.stage === 'new' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                                            request.stage === 'in_progress' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                                request.stage === 'repaired' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                    "bg-zinc-800 text-zinc-400 border-zinc-700"
                                    )}>
                                        {request.stage.replace('_', ' ').toUpperCase()}
                                    </span>
                                    <span className={clsx(
                                        "px-2.5 py-1 rounded-full text-xs font-bold border",
                                        request.priority >= 3 ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-zinc-800 text-zinc-400 border-zinc-700"
                                    )}>
                                        PRIORITY: {request.priority}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{request.subject}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {request.description || "No description provided."}
                                </p>
                            </div>

                            <div className="h-px bg-zinc-800 w-full" />

                            {/* Details Grid */}
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                                        <Briefcase className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 font-medium uppercase">Equipment</p>
                                        <p className="text-zinc-200 font-medium">{request.equipment.name}</p>
                                        <p className="text-xs text-zinc-500">{request.equipment.category.name}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                                        <User className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 font-medium uppercase">Technician</p>
                                        {request.technician ? (
                                            <p className="text-zinc-200 font-medium">{request.technician.name}</p>
                                        ) : (
                                            <p className="text-zinc-600 italic">Unassigned</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                                        <Calendar className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 font-medium uppercase">Scheduled Date</p>
                                        <p className="text-zinc-200 font-medium">
                                            {request.scheduledDate ? new Date(request.scheduledDate).toLocaleDateString() : "Not scheduled"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                                        <Clock className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 font-medium uppercase">Type</p>
                                        <p className="text-zinc-200 font-medium capitalize">{request.type}</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-zinc-800 bg-zinc-900/50">
                            <p className="text-xs text-zinc-600 text-center font-mono">
                                ID: {request.id}
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
