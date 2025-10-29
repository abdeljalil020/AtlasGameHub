import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

export interface CompatibilityIssue {
  severity: 'error' | 'warning';
  category: string;
  message: string;
  components: string[];
  suggestion?: string;
}

interface CompatibilityNoticeProps {
  issues: CompatibilityIssue[];
  showWhenCompatible?: boolean;
}

export default function CompatibilityNotice({
  issues,
  showWhenCompatible = true
}: CompatibilityNoticeProps) {
  const { t } = useTranslation();

  const errors = issues.filter(issue => issue.severity === 'error');
  const warnings = issues.filter(issue => issue.severity === 'warning');

  // If no issues and showWhenCompatible is false, don't render anything
  if (issues.length === 0 && !showWhenCompatible) {
    return null;
  }

  return (
    <div className="space-y-3">
      {/* All compatible - success message */}
      {issues.length === 0 && showWhenCompatible && (
        <Alert className="border-green-500/50 bg-green-500/10">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <AlertTitle className="text-green-500">
            {t('configurator.allCompatible')}
          </AlertTitle>
          <AlertDescription className="text-sm text-muted-foreground">
            All selected components are compatible with each other.
          </AlertDescription>
        </Alert>
      )}

      {/* Error messages */}
      {errors.map((error, index) => (
        <Alert key={`error-${index}`} variant="destructive" className="border-destructive/50">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className="flex items-center gap-2">
            {error.category}
            <Badge variant="destructive" className="text-xs">
              Error
            </Badge>
          </AlertTitle>
          <AlertDescription className="space-y-2">
            <p className="text-sm">{error.message}</p>
            {error.components.length > 0 && (
              <div className="text-xs opacity-80">
                <strong>Affected components:</strong> {error.components.join(", ")}
              </div>
            )}
            {error.suggestion && (
              <div className="mt-2 rounded-md bg-destructive/20 p-2 text-xs">
                <strong>Suggestion:</strong> {error.suggestion}
              </div>
            )}
          </AlertDescription>
        </Alert>
      ))}

      {/* Warning messages */}
      {warnings.map((warning, index) => (
        <Alert key={`warning-${index}`} className="border-yellow-500/50 bg-yellow-500/10">
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
          <AlertTitle className="flex items-center gap-2 text-yellow-500">
            {warning.category}
            <Badge variant="outline" className="border-yellow-500 text-yellow-500 text-xs">
              Warning
            </Badge>
          </AlertTitle>
          <AlertDescription className="space-y-2">
            <p className="text-sm text-foreground">{warning.message}</p>
            {warning.components.length > 0 && (
              <div className="text-xs opacity-80">
                <strong>Affected components:</strong> {warning.components.join(", ")}
              </div>
            )}
            {warning.suggestion && (
              <div className="mt-2 rounded-md bg-yellow-500/20 p-2 text-xs">
                <strong>Suggestion:</strong> {warning.suggestion}
              </div>
            )}
          </AlertDescription>
        </Alert>
      ))}

      {/* Summary */}
      {issues.length > 0 && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {errors.length > 0 && (
            <span className="text-destructive font-medium">
              {errors.length} {errors.length === 1 ? 'error' : 'errors'}
            </span>
          )}
          {errors.length > 0 && warnings.length > 0 && <span>•</span>}
          {warnings.length > 0 && (
            <span className="text-yellow-500 font-medium">
              {warnings.length} {warnings.length === 1 ? 'warning' : 'warnings'}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
