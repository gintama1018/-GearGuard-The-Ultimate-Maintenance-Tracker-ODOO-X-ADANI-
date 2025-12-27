export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
                <p className="text-zinc-400 mt-1">Manage your application preferences</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Profile Settings</h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-xl font-bold text-white">
                            RK
                        </div>
                        <div>
                            <h3 className="font-medium text-white">Rajesh Kumar</h3>
                            <p className="text-sm text-zinc-400">Manager</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Application Settings</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
                        <div>
                            <h3 className="font-medium text-white">Email Notifications</h3>
                            <p className="text-sm text-zinc-400">Receive daily maintenance summaries</p>
                        </div>
                        <div className="w-10 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                            <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
