import ResearchCard from "@/components/app/ResearchCard";
import { research } from "@/data/research";

export default function ResearchList() {
    return (
        <div className="space-y-4">
            {research.map((item) => (
                <ResearchCard
                    key={item.id}
                    research={item}
                />
            ))}
        </div>
    );
}