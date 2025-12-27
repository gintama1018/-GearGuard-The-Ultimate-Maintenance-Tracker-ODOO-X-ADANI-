export default function Loading() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-[#09090b]">
            <div className="space-y-4 text-center">
                <div className="relative w-16 h-16 mx-auto">
                    <div className="absolute inset-0 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm" />
                    <div className="absolute inset-0 rounded-xl border-t-2 border-indigo-500 animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 bg-indigo-500 rounded-sm animate-pulse" />
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-zinc-400 animate-pulse">Initializing GearGuard...</p>
                    <div className="flex justify-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" />
                    </div>
                </div>
            </div>
        </div>
    );
}
