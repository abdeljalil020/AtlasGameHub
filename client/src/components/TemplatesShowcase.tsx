import TemplateCard from "./TemplateCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import esportsImage from "@assets/generated_images/Esports_1080p_gaming_PC_9c1c885a.png";
import performance1440pImage from "@assets/generated_images/1440p_performance_gaming_PC_68fcaecb.png";
import ultra4kImage from "@assets/generated_images/4K_Ultra_gaming_PC_7993db76.png";

//todo: remove mock functionality
const MOCK_TEMPLATES = [
  {
    id: "esports-1080p-good",
    title: "Esports 1080p",
    tier: "Good" as const,
    target: "Esports",
    resolution: "1080p",
    fps: "144fps",
    price: 120000,
    readyUnits: 5,
    cpu: "AMD Ryzen 5 5600",
    gpu: "RTX 4060",
    image: esportsImage,
  },
  {
    id: "esports-1080p-better",
    title: "Esports 1080p Pro",
    tier: "Better" as const,
    target: "Esports",
    resolution: "1080p",
    fps: "240fps",
    price: 155000,
    readyUnits: 3,
    cpu: "AMD Ryzen 5 5600X",
    gpu: "RTX 4060 Ti",
    image: esportsImage,
  },
  {
    id: "1440p-performance-good",
    title: "1440p Performance",
    tier: "Good" as const,
    target: "AAA Games",
    resolution: "1440p",
    fps: "60fps",
    price: 175000,
    readyUnits: 4,
    cpu: "AMD Ryzen 7 5700X",
    gpu: "RTX 4070",
    image: performance1440pImage,
  },
  {
    id: "1440p-performance-best",
    title: "1440p Performance Elite",
    tier: "Best" as const,
    target: "AAA Games",
    resolution: "1440p",
    fps: "144fps",
    price: 240000,
    readyUnits: 2,
    cpu: "AMD Ryzen 7 7800X3D",
    gpu: "RTX 4070 Ti",
    image: performance1440pImage,
  },
  {
    id: "4k-ultra-best",
    title: "4K Ultra",
    tier: "Best" as const,
    target: "AAA Games",
    resolution: "4K",
    fps: "60fps",
    price: 320000,
    readyUnits: 1,
    cpu: "AMD Ryzen 9 7900X",
    gpu: "RTX 4080",
    image: ultra4kImage,
  },
  {
    id: "creator-hybrid",
    title: "Creator Hybrid 1440p",
    tier: "Better" as const,
    target: "Creator",
    resolution: "1440p",
    fps: "High Performance",
    price: 265000,
    readyUnits: 2,
    cpu: "AMD Ryzen 9 5900X",
    gpu: "RTX 4070 Ti",
    image: performance1440pImage,
  },
];

export default function TemplatesShowcase() {
  const [selectedTarget, setSelectedTarget] = useState<string>("all");
  const [selectedResolution, setSelectedResolution] = useState<string>("all");

  const filteredTemplates = MOCK_TEMPLATES.filter((template) => {
    if (selectedTarget !== "all" && template.target !== selectedTarget) return false;
    if (selectedResolution !== "all" && template.resolution !== selectedResolution) return false;
    return true;
  });

  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl font-bold lg:text-5xl">
            Gaming PC <span className="text-primary">Templates</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Pre-configured builds optimized for your favorite games. Buy as-is or customize to your needs.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedTarget === "all" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedTarget("all");
                console.log("Filter: All targets");
              }}
              data-testid="filter-target-all"
            >
              All
            </Badge>
            <Badge
              variant={selectedTarget === "Esports" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedTarget("Esports");
                console.log("Filter: Esports");
              }}
              data-testid="filter-target-esports"
            >
              Esports
            </Badge>
            <Badge
              variant={selectedTarget === "AAA Games" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedTarget("AAA Games");
                console.log("Filter: AAA Games");
              }}
              data-testid="filter-target-aaa"
            >
              AAA Games
            </Badge>
            <Badge
              variant={selectedTarget === "Creator" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedTarget("Creator");
                console.log("Filter: Creator");
              }}
              data-testid="filter-target-creator"
            >
              Creator
            </Badge>
          </div>

          <div className="h-4 w-px bg-border" />

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedResolution === "all" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedResolution("all");
                console.log("Filter: All resolutions");
              }}
              data-testid="filter-resolution-all"
            >
              All
            </Badge>
            <Badge
              variant={selectedResolution === "1080p" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedResolution("1080p");
                console.log("Filter: 1080p");
              }}
              data-testid="filter-resolution-1080p"
            >
              1080p
            </Badge>
            <Badge
              variant={selectedResolution === "1440p" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedResolution("1440p");
                console.log("Filter: 1440p");
              }}
              data-testid="filter-resolution-1440p"
            >
              1440p
            </Badge>
            <Badge
              variant={selectedResolution === "4K" ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => {
                setSelectedResolution("4K");
                console.log("Filter: 4K");
              }}
              data-testid="filter-resolution-4k"
            >
              4K
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} {...template} />
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">No templates match your filters</p>
          </div>
        )}
      </div>
    </section>
  );
}
