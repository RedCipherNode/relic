import ResearchList from "@/components/research/ResearchList";

export default function ResearchPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Research
                </h1>

                <p className="mt-2 text-zinc-500">
                    Organize engineering research,
                    notes, and investigations.
                </p>
            </div>

            <ResearchList />
        </div>
    );
}
