import {
    BookOpen,
    FolderOpen,
    Search,
    Settings,
} from "lucide-react";

export default function Sidebar() {
    return (
        <aside className="flex w-64 flex-col border-r border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 px-5 py-4">
                <h1 className="text-lg font-semibold tracking-tight">
                    Relic
                </h1>

                <p className="mt-1 text-sm text-zinc-500">
                    Engineering Research Archive
                </p>
            </div>

            <nav className="flex-1 p-3">
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    Workspace
                </p>

                <div className="space-y-1">
                    <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-100 px-3 py-2 text-sm font-medium">
                        <BookOpen size={18} />
                        Research
                    </button>

                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-zinc-100">
                        <FolderOpen size={18} />
                        Collections
                    </button>

                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-zinc-100">
                        <Search size={18} />
                        Search
                    </button>
                </div>

                <div className="mt-8">
                    <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                        Recent
                    </p>

                    <div className="space-y-1">
                        <button className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100">
                            SentinelX
                        </button>

                        <button className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100">
                            Hoonter
                        </button>

                        <button className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100">
                            Relic
                        </button>
                    </div>
                </div>
            </nav>

            <div className="border-t border-zinc-200 p-3">
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-zinc-100">
                    <Settings size={18} />
                    Settings
                </button>
            </div>
        </aside>
    );
}