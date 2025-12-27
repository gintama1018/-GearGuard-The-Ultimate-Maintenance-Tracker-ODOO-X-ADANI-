"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Wrench,
    Calendar,
    Monitor,
    Users,
    Settings,
} from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/maintenance", label: "Maintenance", icon: Wrench },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/equipment", label: "Equipment", icon: Monitor },
    { href: "/teams", label: "Teams", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex sticky top-0 h-screen w-64 shrink-0 bg-zinc-950/80 backdrop-blur-xl border-r border-zinc-900 flex-col z-40">
            <div className="h-20 flex items-center px-6">
                <div className="flex items-center gap-2 text-white">
                    <div className="w-8 h-8 bg-gradient-to-br from-white to-zinc-400 rounded-lg flex items-center justify-center shadow-lg shadow-white/5">
                        <div className="w-4 h-4 bg-zinc-950 rounded-sm" />
                    </div>
                    <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">GearGuard</span>
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 group",
                                isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute inset-0 bg-zinc-800/50 rounded-lg border border-zinc-700/50 shadow-sm backdrop-blur-sm"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-3">
                                <Icon
                                    strokeWidth={1.5}
                                    className={clsx(
                                        "w-5 h-5 transition-colors",
                                        isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                                    )}
                                />
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto px-4 pb-4 space-y-4">
                <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/30 dark:bg-zinc-900/30 rounded-xl border border-border backdrop-blur-sm">
                    <span className="text-xs font-medium text-muted-foreground">Theme</span>
                    <ThemeToggle />
                </div>

                <div className="p-4 bg-zinc-900/30 dark:bg-zinc-900/30 rounded-xl border border-border backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-inner">
                            RK
                        </div>
                        <div>
                            <p className="text-sm font-medium text-foreground">Rajesh Kumar</p>
                            <p className="text-xs text-muted-foreground">Manager</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
