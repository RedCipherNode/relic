import { Card, CardContent } from "@/components/ui/card";

export default function ResearchPage() {
  return (
    <div className="grid gap-4">
      <Card>
        <CardContent className="py-6">
          <h3 className="text-lg font-semibold">
            Malware Reverse Engineering
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Investigating PE structure, imports, sections, and
            runtime behavior.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-6">
          <h3 className="text-lg font-semibold">
            Windows Internals
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Loader, memory management, processes, and object manager.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-6">
          <h3 className="text-lg font-semibold">
            Rust Architecture
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Domain-driven design and modular application architecture.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}