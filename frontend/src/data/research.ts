import type { Research } from "@/types/research";

export const research: Research[] = [
    {
        id: "sentinelx",
        title: "Malware Reverse Engineering",
        description:
            "Investigating PE structure, imports, sections, and runtime behavior.",
        tags: ["PE", "Windows", "Rust"],
    },
    {
        id: "windows",
        title: "Windows Internals",
        description:
            "Loader, memory management, object manager, and process architecture.",
        tags: ["Kernel", "Win32", "Memory"],
    },
    {
        id: "rust",
        title: "Rust Architecture",
        description:
            "Domain-driven design for modular desktop and backend applications.",
        tags: ["Rust", "DDD", "SQLite"],
    },
];