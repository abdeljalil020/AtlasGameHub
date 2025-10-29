import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cpu, HardDrive, Fan, Lock, CheckCircle2, AlertCircle, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface PartSlot {
  id: string;
  category: string;
  icon: any;
  selectedPart?: {
    name: string;
    price: number;
  };
  locked?: boolean;
}

interface ConfiguratorPanelProps {
  mode: "easy" | "advanced";
  parts: PartSlot[];
  totalPrice: number;
  powerDraw: number;
  maxPower: number;
  compatibilityIssues?: string[];
  onModeChange?: (mode: "easy" | "advanced") => void;
  onPartSelect?: (categoryId: string) => void;
  onAddToCart?: () => void;
}

export default function ConfiguratorPanel({
  mode,
  parts,
  totalPrice,
  powerDraw,
  maxPower,
  compatibilityIssues = [],
  onModeChange,
  onPartSelect,
  onAddToCart,
}: ConfiguratorPanelProps) {
  const powerPercentage = (powerDraw / maxPower) * 100;

  return (
    <div className="space-y-6">
      <Tabs value={mode} onValueChange={(v) => onModeChange?.(v as "easy" | "advanced")}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="easy" data-testid="tab-easy-mode">Easy Mode</TabsTrigger>
          <TabsTrigger value="advanced" data-testid="tab-advanced-mode">Advanced Mode</TabsTrigger>
        </TabsList>
        
        <TabsContent value="easy" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Quick Build</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Answer a few questions and we'll build the perfect PC for you
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4 mt-6">
          {compatibilityIssues.length > 0 && (
            <Card className="border-destructive bg-destructive/5">
              <CardContent className="flex items-start gap-3 p-4">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-destructive">Compatibility Issues</p>
                  {compatibilityIssues.map((issue, i) => (
                    <p key={i} className="text-sm text-muted-foreground">
                      {issue}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Build Components</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {parts.map((part) => (
                <button
                  key={part.id}
                  className="flex w-full items-center gap-4 rounded-lg border p-4 text-left transition-all hover-elevate active-elevate-2"
                  onClick={() => {
                    if (!part.locked) {
                      onPartSelect?.(part.id);
                      console.log(`Select part: ${part.id}`);
                    }
                  }}
                  disabled={part.locked}
                  data-testid={`button-part-${part.id}`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${part.selectedPart ? 'bg-primary/10' : 'bg-muted'}`}>
                    <part.icon className={`h-6 w-6 ${part.selectedPart ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold">{part.category}</p>
                      {part.locked && <Lock className="h-3 w-3 text-muted-foreground" />}
                    </div>
                    {part.selectedPart ? (
                      <div>
                        <p className="text-sm text-muted-foreground truncate">{part.selectedPart.name}</p>
                        <p className="text-xs text-muted-foreground">{part.selectedPart.price.toLocaleString()} DZD</p>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Not selected</p>
                    )}
                  </div>

                  {part.selectedPart && <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />}
                </button>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="sticky bottom-0">
        <CardContent className="space-y-4 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Power Draw
              </span>
              <span className="font-semibold">{powerDraw}W / {maxPower}W</span>
            </div>
            <Progress value={powerPercentage} className="h-2" data-testid="progress-power" />
            {powerPercentage > 90 && (
              <p className="text-xs text-destructive">Warning: Close to power limit</p>
            )}
          </div>

          <div className="flex items-baseline justify-between border-t pt-4">
            <span className="text-sm font-medium">Total Price</span>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-bold" data-testid="text-total-price">
                {totalPrice.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">DZD</span>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full font-heading"
            onClick={() => {
              onAddToCart?.();
              console.log("Add build to cart");
            }}
            disabled={parts.some(p => !p.selectedPart) || compatibilityIssues.length > 0}
            data-testid="button-add-to-cart"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

import { ShoppingCart } from "lucide-react";
