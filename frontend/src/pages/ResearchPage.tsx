import ResearchCard from "@/components/app/ResearchCard";

const research = [
    {
        title: "Malware Reverse Engineering",
        description:
            "Investigating PE structure, imports, sections, and runtime behavior.",
        tags: ["PE", "Windows", "Rust"],
    },
    {
        title: "Windows Internals",
        description:
            "Loader, memory management, object manager, and process architecture.",
        tags: ["Kernel", "Win32", "Memory"],
    },
    {
        title: "Rust Architecture",
        description:
            "Domain-driven design for modular desktop and backend applications.",
        tags: ["Rust", "DDD", "SQLite"],
    },
];

export default function ResearchPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Research
                </h1>

                <p className="mt-2 text-zinc-500">
                    Organize engineering research, notes, and investigations.
                </p>
            </div>

            <div className="space-y-4">
                {research.map((item) => (
                    <ResearchCard
                        key={item.title}
                        {...item}
                    />
                ))}
            </div>
        </div>
    );
}