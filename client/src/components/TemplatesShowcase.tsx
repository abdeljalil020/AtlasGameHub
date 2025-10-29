import TemplateCard from "./TemplateCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Template } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function TemplatesShowcase() {
  const [selectedTarget, setSelectedTarget] = useState<string>("all");
  const [selectedResolution, setSelectedResolution] = useState<string>("all");

  const { data: templates, isLoading, isError } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const filteredTemplates = templates?.filter((template) => {
    if (selectedTarget !== "all" && template.target !== selectedTarget) return false;
    if (selectedResolution !== "all" && template.resolution !== selectedResolution) return false;
    return true;
  }) || [];

  if (isError) {
    return (
      <section className="py-20">
        <div className="container px-4">
          <div className="py-20 text-center">
            <p className="text-lg text-destructive">Failed to load templates. Please try again later.</p>
          </div>
        </div>
      </section>
    );
  }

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

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-lg bg-card p-6 space-y-4">
                <Skeleton className="h-48 w-full rounded-md" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template) => (
                <TemplateCard 
                  key={template.id} 
                  {...template}
                />
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-lg text-muted-foreground">No templates match your filters</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
