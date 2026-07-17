import { Outlet } from "react-router-dom";

import Sidebar from "@/components/app/Sidebar";
import Topbar from "@/components/app/Topbar";

export default function AppLayout() {
    return (
        <div className="flex h-screen bg-zinc-50">
            <Sidebar />

            <div className="flex flex-1 flex-col">
                <Topbar />

                <main className="flex-1 overflow-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}