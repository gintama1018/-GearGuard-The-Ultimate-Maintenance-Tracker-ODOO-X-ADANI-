"use client";

import { Search, Filter, Plus, Bell } from "lucide-react";

export default function Header() {
    return (
        <header className="flex items-center justify-between mb-8 sticky top-0 z-40 py-4 bg-[#09090b]/80 backdrop-blur-md -mx-8 px-8 border-b border-zinc-800/50">
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-hover:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search equipment, requests..."
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400 hover:text-white border border-transparent hover:border-zinc-700 relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-black" />
                </button>

                <button className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400 hover:text-white border border-transparent hover:border-zinc-700 flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    <span className="text-sm font-medium hidden md:inline">Filter</span>
                </button>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-blue-600/20 active:scale-95">
                    <Plus className="w-5 h-5" />
                    <span>Create</span>
                </button>
            </div>
        </header>
    );
}
