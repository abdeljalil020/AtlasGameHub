import { Button } from "@/components/ui/button";
import { Cpu, Wrench, ShoppingBag, Shield, Truck, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Gaming_PC_hero_setup_25ed02b8.png";

interface HeroProps {
  onTemplateClick?: () => void;
  onBuildClick?: () => void;
  onShopClick?: () => void;
}

export default function Hero({ onTemplateClick, onBuildClick, onShopClick }: HeroProps) {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      <div className="container relative z-10 flex min-h-[600px] items-center px-4 lg:min-h-[700px]">
        <div className="max-w-2xl space-y-8 py-20">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight lg:text-6xl">
              Build Your Dream{" "}
              <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">
                Gaming Setup
              </span>
            </h1>
            <p className="text-lg text-muted-foreground lg:text-xl">
              Pre-configured gaming PCs for Algeria. Start with proven templates or build from scratch with guaranteed compatibility.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="font-heading text-base"
              onClick={() => {
                onTemplateClick?.();
                console.log("Start from Template clicked");
              }}
              data-testid="button-start-template"
            >
              <Cpu className="mr-2 h-5 w-5" />
              Start from a Template
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-heading text-base backdrop-blur-sm bg-background/50"
              onClick={() => {
                onBuildClick?.();
                console.log("Build from Scratch clicked");
              }}
              data-testid="button-build-scratch"
            >
              <Wrench className="mr-2 h-5 w-5" />
              Build from Scratch
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="font-heading text-base"
              onClick={() => {
                onShopClick?.();
                console.log("Shop Parts clicked");
              }}
              data-testid="button-shop-parts"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Shop Parts
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8 lg:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg border bg-card/50 p-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">COD Available</p>
                <p className="text-xs text-muted-foreground">All wilayas</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border bg-card/50 p-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">1 Year Warranty</p>
                <p className="text-xs text-muted-foreground">All parts</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border bg-card/50 p-4 backdrop-blur-sm col-span-2 lg:col-span-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Free Assembly</p>
                <p className="text-xs text-muted-foreground">Expert technicians</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
