import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cpu, Zap } from "lucide-react";

interface TemplateCardProps {
  id: number;
  title: string;
  tier: "Good" | "Better" | "Best";
  target: string;
  resolution: string;
  fps: string;
  price: number;
  readyUnits: number;
  cpu: string;
  gpu: string;
  image: string;
  onBuy?: (id: number) => void;
  onCustomize?: (id: number) => void;
}

export default function TemplateCard({
  id,
  title,
  tier,
  target,
  resolution,
  fps,
  price,
  readyUnits,
  cpu,
  gpu,
  image,
  onBuy,
  onCustomize,
}: TemplateCardProps) {
  const tierColor = {
    Good: "bg-muted text-muted-foreground",
    Better: "bg-primary/20 text-primary border-primary/50",
    Best: "bg-destructive/20 text-destructive border-destructive/50",
  }[tier];

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-template-${id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Badge
            className={`absolute right-4 top-4 border ${tierColor}`}
            data-testid={`badge-tier-${id}`}
          >
            {tier}
          </Badge>
          {readyUnits > 0 && (
            <Badge
              variant="default"
              className="absolute bottom-4 left-4"
              data-testid={`badge-ready-${id}`}
            >
              <Zap className="mr-1 h-3 w-3" />
              Ready: {readyUnits} units
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-6">
        <div>
          <h3 className="font-heading text-xl font-bold" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {target} • {resolution} @ {fps}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Cpu className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">CPU:</span>
            <span className="font-medium">{cpu}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Cpu className="h-4 w-4 text-destructive" />
            <span className="text-muted-foreground">GPU:</span>
            <span className="font-medium">{gpu}</span>
          </div>
        </div>

        <div className="pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-bold" data-testid={`text-price-${id}`}>
              {price.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">DZD</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 p-6 pt-0">
        <Button
          className="flex-1 font-heading"
          onClick={() => {
            onBuy?.(id);
            console.log(`Buy template ${id}`);
          }}
          data-testid={`button-buy-${id}`}
        >
          Buy Now
        </Button>
        <Button
          variant="outline"
          className="flex-1 font-heading"
          onClick={() => {
            onCustomize?.(id);
            console.log(`Customize template ${id}`);
          }}
          data-testid={`button-customize-${id}`}
        >
          Customize
        </Button>
      </CardFooter>
    </Card>
  );
}
