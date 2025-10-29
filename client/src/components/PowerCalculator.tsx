import { Zap, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

interface PowerAnalysis {
  estimatedWattage: number;
  recommendedPSU: number;
  psuSufficient: boolean;
}

interface PowerCalculatorProps {
  powerAnalysis: PowerAnalysis;
  selectedPSU?: {
    name: string;
    wattage: number;
  };
  className?: string;
}

export default function PowerCalculator({
  powerAnalysis,
  selectedPSU,
  className = ""
}: PowerCalculatorProps) {
  const { t } = useTranslation();

  const { estimatedWattage, recommendedPSU, psuSufficient } = powerAnalysis;
  const psuWattage = selectedPSU?.wattage || recommendedPSU;

  // Calculate percentage for progress bar
  const percentage = Math.min((estimatedWattage / psuWattage) * 100, 100);

  // Determine status color
  const getStatusColor = () => {
    if (percentage > 90) return "destructive";
    if (percentage > 75) return "warning";
    return "success";
  };

  const statusColor = getStatusColor();

  return (
    <Card className={`p-4 ${className}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">{t('configurator.powerDraw')}</h3>
          </div>
          {selectedPSU && (
            <div>
              {psuSufficient ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-destructive" />
              )}
            </div>
          )}
        </div>

        {/* Power Usage */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted-foreground">Estimated Power</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">{estimatedWattage}</span>
              <span className="text-sm text-muted-foreground">W</span>
            </div>
          </div>

          {/* Progress Bar */}
          {selectedPSU && (
            <>
              <Progress
                value={percentage}
                className="h-2"
                indicatorClassName={
                  statusColor === "destructive"
                    ? "bg-destructive"
                    : statusColor === "warning"
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{Math.round(percentage)}% of PSU capacity</span>
                <span>{psuWattage}W PSU</span>
              </div>
            </>
          )}
        </div>

        {/* Recommended PSU */}
        {!selectedPSU || !psuSufficient ? (
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
            <div className="flex items-start gap-2">
              <Zap className="h-4 w-4 text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  {t('configurator.recommendedPSU')}
                </p>
                <p className="text-2xl font-bold text-primary">
                  {recommendedPSU}W
                </p>
                <p className="text-xs text-muted-foreground">
                  Includes 20% headroom for efficiency and peak loads
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Status Messages */}
        {selectedPSU && (
          <div className="space-y-2">
            {psuSufficient ? (
              <div className="flex items-center gap-2 text-sm">
                <Badge variant="outline" className="border-green-500 text-green-500">
                  Sufficient
                </Badge>
                <span className="text-muted-foreground">
                  {selectedPSU.name} ({psuWattage}W)
                </span>
              </div>
            ) : (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-destructive">
                      PSU Insufficient
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Selected PSU ({psuWattage}W) is below recommended ({recommendedPSU}W).
                      System may be unstable under load.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {percentage > 75 && percentage <= 90 && psuSufficient && (
              <div className="rounded-lg border border-yellow-500/50 bg-yellow-500/10 p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-yellow-500">
                      High PSU Usage
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Your build uses {Math.round(percentage)}% of PSU capacity. Consider a higher wattage PSU for better efficiency and future upgrades.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Power Breakdown (Optional - can be expanded) */}
        <details className="text-xs text-muted-foreground">
          <summary className="cursor-pointer hover:text-foreground">
            View power breakdown
          </summary>
          <div className="mt-2 space-y-1 pl-4">
            <p>• CPU + GPU: ~{Math.round(estimatedWattage * 0.8)}W</p>
            <p>• RAM + Storage: ~{Math.round(estimatedWattage * 0.1)}W</p>
            <p>• Motherboard + Fans: ~{Math.round(estimatedWattage * 0.1)}W</p>
            <p className="pt-2 border-t">
              <strong>Total:</strong> {estimatedWattage}W
            </p>
            <p>
              <strong>Recommended:</strong> {recommendedPSU}W (includes 20% headroom)
            </p>
          </div>
        </details>
      </div>
    </Card>
  );
}
