import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Search, 
  CheckCircle2, 
  Clock, 
  Wrench, 
  Truck, 
  PackageCheck,
  Home
} from "lucide-react";
import Header from "@/components/Header";
import type { Order, OrderItem } from "@shared/schema";

const ORDER_STATUSES = {
  new: { label: "Order Received", icon: CheckCircle2, description: "We've received your order" },
  assembling: { label: "Assembling PC", icon: Wrench, description: "Building and testing your PC" },
  shipped: { label: "Shipped", icon: Truck, description: "Your order is on the way" },
  delivered: { label: "Delivered", icon: PackageCheck, description: "Order delivered successfully" },
  completed: { label: "Completed", icon: CheckCircle2, description: "Payment received, order complete" },
};

const STATUS_ORDER = ["new", "assembling", "shipped", "delivered", "completed"];

export default function OrderTracking() {
  const [, params] = useRoute("/track/:orderId?");
  const [, setLocation] = useLocation();
  const [searchOrderId, setSearchOrderId] = useState(params?.orderId || "");
  const [trackingOrderId, setTrackingOrderId] = useState(params?.orderId || "");

  const { data: orderData, isLoading, error } = useQuery<Order & { items: OrderItem[] }>({
    queryKey: ["/api/orders", trackingOrderId],
    enabled: !!trackingOrderId,
  });

  const handleTrack = () => {
    if (searchOrderId.trim()) {
      setTrackingOrderId(searchOrderId.trim());
      setLocation(`/track/${searchOrderId.trim()}`);
    }
  };

  const getCurrentStatusIndex = () => {
    if (!orderData) return 0;
    return STATUS_ORDER.indexOf(orderData.status);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <div className="container px-4 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold mb-2">Track Your Order</h1>
          <p className="text-muted-foreground">
            Enter your order ID to check the status of your order
          </p>
        </div>

        <Card className="p-6 mb-8">
          <div className="flex gap-2">
            <Input
              placeholder="Enter Order ID (e.g., AGH-123456789-XXXXX)"
              value={searchOrderId}
              onChange={(e) => setSearchOrderId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              data-testid="input-order-id"
              className="flex-1"
            />
            <Button onClick={handleTrack} data-testid="button-track">
              <Search className="h-4 w-4 mr-2" />
              Track
            </Button>
          </div>
        </Card>

        {isLoading && (
          <Card className="p-12 text-center">
            <Clock className="h-12 w-12 mx-auto text-muted-foreground animate-pulse mb-4" />
            <p className="text-muted-foreground">Loading order details...</p>
          </Card>
        )}

        {error && (
          <Card className="p-12 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-bold mb-2">Order Not Found</h2>
            <p className="text-muted-foreground mb-4">
              We couldn't find an order with ID: <strong>{trackingOrderId}</strong>
            </p>
            <p className="text-sm text-muted-foreground">
              Please check your order ID and try again
            </p>
          </Card>
        )}

        {orderData && !error && (
          <>
            <Card className="p-6 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="font-heading text-2xl font-bold mb-1">
                    Order #{orderData.orderId}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Placed on {new Date(orderData.createdAt).toLocaleDateString("en-DZ", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </p>
                </div>
                <Badge 
                  variant={orderData.status === "completed" ? "default" : "secondary"}
                  className="text-sm"
                  data-testid="badge-order-status"
                >
                  {ORDER_STATUSES[orderData.status as keyof typeof ORDER_STATUSES]?.label || orderData.status}
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  {STATUS_ORDER.map((status, index) => {
                    const StatusIcon = ORDER_STATUSES[status as keyof typeof ORDER_STATUSES].icon;
                    const isActive = index <= getCurrentStatusIndex();
                    const isCurrent = index === getCurrentStatusIndex();

                    return (
                      <div key={status} className="flex gap-4 relative">
                        {index < STATUS_ORDER.length - 1 && (
                          <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-border">
                            <div 
                              className={`absolute inset-0 bg-primary transition-all duration-500 ${
                                isActive && !isCurrent ? "scale-y-100" : "scale-y-0"
                              }`}
                              style={{ transformOrigin: "top" }}
                            />
                          </div>
                        )}
                        <div className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                          isActive 
                            ? "border-primary bg-primary text-primary-foreground" 
                            : "border-muted bg-background"
                        } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}>
                          <StatusIcon className="h-4 w-4" />
                        </div>
                        <div className={`flex-1 pb-8 ${index === STATUS_ORDER.length - 1 ? "pb-0" : ""}`}>
                          <h3 className={`font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                            {ORDER_STATUSES[status as keyof typeof ORDER_STATUSES].label}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {ORDER_STATUSES[status as keyof typeof ORDER_STATUSES].description}
                          </p>
                          {isCurrent && orderData.status === "shipped" && orderData.trackingNumber && (
                            <div className="mt-2 inline-block bg-muted px-3 py-1 rounded-md">
                              <span className="text-xs text-muted-foreground">Tracking: </span>
                              <span className="text-xs font-mono font-medium">{orderData.trackingNumber}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card className="p-6 mb-6">
              <h3 className="font-heading text-lg font-bold mb-4">Delivery Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer</span>
                  <span className="font-medium">{orderData.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{orderData.customerPhone}</span>
                </div>
                {orderData.customerEmail && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{orderData.customerEmail}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address</span>
                  <span className="font-medium text-right">{orderData.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wilaya</span>
                  <span className="font-medium">{orderData.wilaya}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Method</span>
                  <span className="font-medium">
                    {orderData.deliveryMethod === "delivery" ? "Home Delivery" : "Store Pickup"}
                  </span>
                </div>
              </div>
            </Card>

            {orderData.items && orderData.items.length > 0 && (
              <Card className="p-6">
                <h3 className="font-heading text-lg font-bold mb-4">Order Items</h3>
                <div className="space-y-3">
                  {orderData.items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span>
                        {item.name} <span className="text-muted-foreground">x{item.quantity}</span>
                      </span>
                      <span className="font-medium">
                        {(item.price * item.quantity).toLocaleString()} DZD
                      </span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium">{orderData.subtotal.toLocaleString()} DZD</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-medium">{orderData.deliveryFee.toLocaleString()} DZD</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">{orderData.total.toLocaleString()} DZD</span>
                  </div>
                </div>
              </Card>
            )}

            <div className="mt-6 text-center">
              <Button onClick={() => setLocation("/")} variant="outline" data-testid="button-home">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
