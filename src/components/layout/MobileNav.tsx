"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard, Wrench, Calendar, Monitor, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/maintenance", label: "Maintenance", icon: Wrench },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/equipment", label: "Equipment", icon: Monitor },
    { href: "/teams", label: "Teams", icon: Users },
];

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="md:hidden flex items-center justify-between p-4 bg-zinc-950 border-b border-zinc-900 sticky top-0 z-50">
            <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 bg-gradient-to-br from-white to-zinc-400 rounded-lg flex items-center justify-center shadow-lg shadow-white/5">
                    <div className="w-4 h-4 bg-zinc-950 rounded-sm" />
                </div>
                <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">GearGuard</span>
            </div>

            <button onClick={() => setIsOpen(true)} className="p-2 text-zinc-400 hover:text-white transition-colors">
                <Menu className="w-6 h-6" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-50 bg-zinc-950 flex flex-col p-4"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <span className="font-bold text-xl text-white">Menu</span>
                            <button onClick={() => setIsOpen(false)} className="p-2 text-zinc-400 hover:text-white transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <nav className="space-y-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={clsx(
                                            "flex items-center gap-4 p-4 rounded-xl text-lg font-medium transition-all",
                                            isActive ? "bg-zinc-900 text-white border border-zinc-800" : "text-zinc-500 hover:text-white hover:bg-zinc-900/50"
                                        )}
                                    >
                                        <Icon strokeWidth={1.5} className="w-6 h-6" />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
