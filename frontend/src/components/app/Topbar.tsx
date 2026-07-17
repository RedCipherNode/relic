import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Topbar() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-6">
            <div className="relative w-full max-w-sm">
                <Search
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
                    size={18}
                />

                <Input
                    placeholder="Search research..."
                    className="pl-10"
                />
            </div>

            <Button className="ml-6">
                <Plus size={18} />
                New Research
            </Button>
        </header>
    );
}