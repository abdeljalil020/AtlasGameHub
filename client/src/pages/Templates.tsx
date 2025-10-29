import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TemplateCard from "@/components/TemplateCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { SlidersHorizontal } from "lucide-react";
import type { Template } from "@shared/schema";

export default function Templates() {
  const { t } = useTranslation();

  // Filters
  const [selectedTarget, setSelectedTarget] = useState<string>("all");
  const [selectedResolution, setSelectedResolution] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>("popular");

  // Fetch templates
  const { data: templates, isLoading, isError } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  // Apply filters
  const filteredTemplates = templates?.filter((template) => {
    if (selectedTarget !== "all" && template.target !== selectedTarget) return false;
    if (selectedResolution !== "all" && template.resolution !== selectedResolution) return false;
    if (template.price < priceRange[0] || template.price > priceRange[1]) return false;
    if (inStockOnly && template.readyUnits <= 0) return false;
    return true;
  }) || [];

  // Apply sorting
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "newest":
        // Assuming newer templates have higher IDs
        return b.id - a.id;
      case "popular":
      default:
        // For now, just use ID as proxy for popularity
        return b.id - a.id;
    }
  });

  if (isError) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container px-4 py-20">
          <div className="text-center">
            <p className="text-lg text-destructive">{t('templates.failedLoad')}</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="border-b bg-muted/30 py-12">
        <div className="container px-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold lg:text-5xl">
              {t('templates.title')}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {t('templates.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Content */}
      <section className="py-12">
        <div className="container px-4">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Sidebar Filters */}
            <aside className="space-y-6">
              <div className="rounded-lg border bg-card p-4">
                <div className="flex items-center gap-2 mb-4">
                  <SlidersHorizontal className="h-4 w-4" />
                  <h3 className="font-semibold">{t('templates.filters')}</h3>
                </div>

                {/* Target Filter */}
                <div className="space-y-2 mb-6">
                  <Label className="text-sm font-medium">Target</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={selectedTarget === "all" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedTarget("all")}
                    >
                      {t('templates.allTargets')}
                    </Badge>
                    <Badge
                      variant={selectedTarget === "Esports" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedTarget("Esports")}
                    >
                      {t('templates.esports')}
                    </Badge>
                    <Badge
                      variant={selectedTarget === "AAA Games" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedTarget("AAA Games")}
                    >
                      {t('templates.aaaGames')}
                    </Badge>
                    <Badge
                      variant={selectedTarget === "Creator" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedTarget("Creator")}
                    >
                      {t('templates.creator')}
                    </Badge>
                  </div>
                </div>

                {/* Resolution Filter */}
                <div className="space-y-2 mb-6">
                  <Label className="text-sm font-medium">Resolution</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={selectedResolution === "all" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedResolution("all")}
                    >
                      {t('templates.allTargets')}
                    </Badge>
                    <Badge
                      variant={selectedResolution === "1080p" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedResolution("1080p")}
                    >
                      {t('templates.resolution1080p')}
                    </Badge>
                    <Badge
                      variant={selectedResolution === "1440p" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedResolution("1440p")}
                    >
                      {t('templates.resolution1440p')}
                    </Badge>
                    <Badge
                      variant={selectedResolution === "4K" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => setSelectedResolution("4K")}
                    >
                      {t('templates.resolution4K')}
                    </Badge>
                  </div>
                </div>

                {/* Price Range Slider */}
                <div className="space-y-2 mb-6">
                  <Label className="text-sm font-medium">{t('shop.priceRange')}</Label>
                  <div className="px-2">
                    <Slider
                      min={0}
                      max={500000}
                      step={10000}
                      value={priceRange}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{priceRange[0].toLocaleString()} {t('common.currency')}</span>
                      <span>{priceRange[1].toLocaleString()} {t('common.currency')}</span>
                    </div>
                  </div>
                </div>

                {/* In Stock Toggle */}
                <div className="flex items-center justify-between">
                  <Label htmlFor="in-stock" className="text-sm font-medium">
                    {t('shop.inStock')}
                  </Label>
                  <Switch
                    id="in-stock"
                    checked={inStockOnly}
                    onCheckedChange={setInStockOnly}
                  />
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="space-y-6">
              {/* Sorting & Results Count */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {sortedTemplates.length} templates found
                </p>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={t('common.sort')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">{t('templates.sortPopular')}</SelectItem>
                    <SelectItem value="price-asc">{t('templates.sortPrice')} (Low-High)</SelectItem>
                    <SelectItem value="price-desc">{t('templates.sortPrice')} (High-Low)</SelectItem>
                    <SelectItem value="newest">{t('templates.sortNewest')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Templates Grid */}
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
              ) : sortedTemplates.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedTemplates.map((template) => (
                    <TemplateCard key={template.id} {...template} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center">
                  <p className="text-lg text-muted-foreground">
                    {t('templates.noTemplates')}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      setSelectedTarget("all");
                      setSelectedResolution("all");
                      setPriceRange([0, 500000]);
                      setInStockOnly(false);
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
