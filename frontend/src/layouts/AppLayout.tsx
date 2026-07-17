import { Outlet } from "react-router-dom";
import {
  BookOpen,
  FolderOpen,
  Search,
  Settings,
} from "lucide-react";

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-zinc-50 text-zinc-900">
      <aside className="flex w-64 flex-col border-r border-zinc-200 bg-white">
        <div className="border-b border-zinc-200 px-5 py-4">
          <h1 className="text-lg font-semibold tracking-tight">
            Relic
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            Engineering Research Archive
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-zinc-100">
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
        </nav>

        <div className="border-t border-zinc-200 p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-zinc-100">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-6">
          <h2 className="text-lg font-semibold">
            Research
          </h2>

          <div className="text-sm text-zinc-500">
            Local-first
          </div>
        </header>

        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}