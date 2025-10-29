import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Download, Package, Truck, Wrench } from "lucide-react";

interface OrderTrackingProps {
  orderId: string;
  status: "new" | "assembling" | "ready" | "shipped" | "delivered" | "settled";
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  tracking?: string;
  onDownloadInvoice?: () => void;
  onDownloadBuildSheet?: () => void;
}

export default function OrderTracking({
  orderId,
  status,
  items,
  total,
  tracking,
  onDownloadInvoice,
  onDownloadBuildSheet,
}: OrderTrackingProps) {
  const statuses = [
    { id: "new", label: "Order Placed", icon: Circle },
    { id: "assembling", label: "Assembling", icon: Wrench },
    { id: "ready", label: "Ready", icon: Package },
    { id: "shipped", label: "Shipped", icon: Truck },
    { id: "delivered", label: "Delivered", icon: CheckCircle2 },
    { id: "settled", label: "COD Settled", icon: CheckCircle2 },
  ];

  const currentStatusIndex = statuses.findIndex((s) => s.id === status);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-heading">Order #{orderId}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">Track your order status</p>
            </div>
            <Badge variant="default" className="text-sm" data-testid="badge-order-status">
              {statuses[currentStatusIndex].label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {statuses.map((s, index) => {
              const isComplete = index <= currentStatusIndex;
              const Icon = s.icon;

              return (
                <div key={s.id} className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                      isComplete
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted bg-muted text-muted-foreground"
                    }`}
                    data-testid={`status-${s.id}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-semibold ${
                        isComplete ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {s.label}
                    </p>
                  </div>
                  {isComplete && index < statuses.length - 1 && (
                    <div className="absolute left-[1.25rem] top-[3.5rem] h-full w-0.5 bg-primary" />
                  )}
                </div>
              );
            })}
          </div>

          {tracking && (
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="text-sm font-medium">Tracking Number</p>
              <p className="font-mono text-sm text-muted-foreground mt-1" data-testid="text-tracking">
                {tracking}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Order Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
              <div>
                <p className="text-sm font-medium" data-testid={`text-item-${i}`}>
                  {item.name}
                </p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold">{item.price.toLocaleString()} DZD</p>
            </div>
          ))}

          <div className="flex items-center justify-between border-t pt-3">
            <p className="font-semibold">Total</p>
            <p className="font-heading text-xl font-bold" data-testid="text-order-total">
              {total.toLocaleString()} DZD
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            onDownloadInvoice?.();
            console.log("Download invoice");
          }}
          data-testid="button-download-invoice"
        >
          <Download className="mr-2 h-4 w-4" />
          Invoice
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            onDownloadBuildSheet?.();
            console.log("Download build sheet");
          }}
          data-testid="button-download-build-sheet"
        >
          <Download className="mr-2 h-4 w-4" />
          Build Sheet
        </Button>
      </div>
    </div>
  );
}
