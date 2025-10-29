import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Package, MapPin, Phone, Mail } from "lucide-react";
import Header from "@/components/Header";
import type { Order } from "@shared/schema";

export default function OrderConfirmation() {
  const [, params] = useRoute("/order/:orderId");
  const [, setLocation] = useLocation();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/orders", params?.orderId],
    enabled: !!params?.orderId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container px-4 py-20 text-center">
          <p className="text-muted-foreground">Loading order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-2">Order not found</h1>
          <p className="text-muted-foreground mb-4">The order you're looking for doesn't exist</p>
          <Button onClick={() => setLocation("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <div className="container px-4 py-12 max-w-2xl">
        <Card className="p-8 text-center mb-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-heading text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-4">
            Thank you for your order. We'll contact you soon to confirm delivery.
          </p>
          <div className="inline-block bg-muted px-4 py-2 rounded-lg">
            <span className="text-sm text-muted-foreground">Order ID: </span>
            <span className="font-mono font-bold" data-testid="text-order-id">{order.orderId}</span>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="font-heading text-xl font-bold mb-4">Order Details</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Package className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="font-medium">Delivery Method</p>
                <p className="text-sm text-muted-foreground">
                  {order.deliveryMethod === "delivery" ? "Home Delivery (COD)" : "Store Pickup"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="font-medium">Delivery Address</p>
                <p className="text-sm text-muted-foreground">{order.address}</p>
                <p className="text-sm text-muted-foreground">{order.wilaya}, Algeria</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="font-medium">Contact</p>
                <p className="text-sm text-muted-foreground">{order.customerPhone}</p>
                {order.customerEmail && (
                  <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="font-heading text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium">{order.subtotal.toLocaleString()} DZD</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-medium">{order.deliveryFee.toLocaleString()} DZD</span>
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">{order.total.toLocaleString()} DZD</span>
            </div>
          </div>
        </Card>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
          <p className="font-medium mb-1">What happens next?</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• We'll call you within 24 hours to confirm your order</li>
            <li>• Your PC will be assembled and tested (2-3 days)</li>
            <li>• We'll ship it to your address via delivery service</li>
            <li>• Pay cash when you receive your order</li>
          </ul>
        </div>

        <div className="flex gap-4">
          <Button onClick={() => setLocation("/")} variant="outline" className="flex-1" data-testid="button-home">
            Back to Home
          </Button>
          <Button onClick={() => setLocation(`/track/${order.orderId}`)} className="flex-1" data-testid="button-track-order">
            Track Order
          </Button>
        </div>
      </div>
    </div>
  );
}
