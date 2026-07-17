import type { Research } from "@/types/research";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type ResearchCardProps = {
    research: Research;
};

export default function ResearchCard({
    research,
}: ResearchCardProps) {
    return (
        <Card className="transition-shadow hover:shadow-sm">
            <CardContent className="space-y-4 p-5">
                <div>
                    <h3 className="text-base font-semibold">
                        {research.title}
                    </h3>

                    <p className="mt-2 text-sm text-zinc-600">
                        {research.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {research.tags.map((tag) => (
                        <Badge
                            key={tag}
                            variant="secondary"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}