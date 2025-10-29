import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { WILAYAS } from "@shared/wilayas";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Package, Truck, CheckCircle } from "lucide-react";
import Header from "@/components/Header";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().regex(/^(0|\+213)[5-7][0-9]{8}$/, "Invalid Algerian phone number"),
  customerEmail: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.string().email("Invalid email").optional()
  ),
  wilaya: z.string().min(1, "Please select a wilaya"),
  address: z.string().min(10, "Address must be at least 10 characters"),
  deliveryMethod: z.enum(["delivery", "pickup"]),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      wilaya: "",
      address: "",
      deliveryMethod: "delivery",
    },
  });

  const selectedWilaya = form.watch("wilaya");
  const deliveryMethod = form.watch("deliveryMethod");
  
  const wilayaData = WILAYAS.find((w) => w.code === selectedWilaya);
  const deliveryFee = deliveryMethod === "delivery" ? (wilayaData?.deliveryFee || 0) : 0;
  const total = subtotal + deliveryFee;

  const createOrderMutation = useMutation({
    mutationFn: async (data: CheckoutForm) => {
      const orderId = `AGH-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      const orderData = {
        orderId,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail || undefined,
        wilaya: wilayaData?.name || data.wilaya,
        address: data.address,
        deliveryMethod: data.deliveryMethod,
        deliveryFee,
        subtotal,
        total,
        items: items.map((item) => ({
          productId: item.productId,
          templateId: item.templateId,
          name: item.template?.title || item.product?.name || "Unknown Item",
          quantity: item.quantity,
          price: item.template?.price || item.product?.price || 0,
        })),
      };

      return apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: async (response) => {
      const order = await response.json();
      await clearCart();
      toast({
        title: "Order placed successfully!",
        description: `Order ID: ${order.orderId}`,
      });
      setLocation(`/order/${order.orderId}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleContinue = async () => {
    let fieldsToValidate: (keyof CheckoutForm)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ["customerName", "customerPhone", "customerEmail"];
    } else if (step === 2) {
      fieldsToValidate = ["deliveryMethod", "wilaya", "address"];
    }
    
    const isValid = await form.trigger(fieldsToValidate);
    
    if (isValid) {
      if (step < 3) {
        setStep(step + 1);
      } else {
        form.handleSubmit((data) => createOrderMutation.mutate(data))();
      }
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container px-4 py-20 text-center">
          <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-4">Add some products to checkout</p>
          <Button onClick={() => setLocation("/")} data-testid="button-back-home">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <div className="container px-4 py-12 max-w-4xl">
        <h1 className="font-heading text-3xl font-bold mb-8">Checkout</h1>

        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div
                className={`h-2 flex-1 rounded-full ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
              {s < 3 && <div className="h-2 w-2 rounded-full bg-muted" />}
            </div>
          ))}
        </div>

        <Form {...form}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            {step === 1 && (
              <Card className="p-6">
                <h2 className="font-heading text-xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Ahmed Benali" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="0555123456" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="ahmed@example.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>
            )}

            {step === 2 && (
              <Card className="p-6">
                <h2 className="font-heading text-xl font-bold mb-4">Delivery Details</h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="deliveryMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Delivery Method</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="gap-4"
                          >
                            <div className="flex items-center space-x-2 border rounded-lg p-4 hover-elevate cursor-pointer">
                              <RadioGroupItem value="delivery" id="delivery" data-testid="radio-delivery" />
                              <label htmlFor="delivery" className="flex-1 cursor-pointer">
                                <div className="flex items-center gap-2">
                                  <Truck className="h-5 w-5 text-primary" />
                                  <span className="font-medium">Home Delivery (COD)</span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  Pay cash when you receive your order
                                </p>
                              </label>
                            </div>
                            <div className="flex items-center space-x-2 border rounded-lg p-4 hover-elevate cursor-pointer">
                              <RadioGroupItem value="pickup" id="pickup" data-testid="radio-pickup" />
                              <label htmlFor="pickup" className="flex-1 cursor-pointer">
                                <div className="flex items-center gap-2">
                                  <Package className="h-5 w-5 text-primary" />
                                  <span className="font-medium">Store Pickup (Free)</span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  Pick up from our store in Algiers
                                </p>
                              </label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="wilaya"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Wilaya</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-wilaya">
                              <SelectValue placeholder="Select your wilaya" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {WILAYAS.map((wilaya) => (
                              <SelectItem key={wilaya.code} value={wilaya.code}>
                                {wilaya.code} - {wilaya.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Street, building, apartment number"
                            {...field}
                            data-testid="input-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>
            )}

            {step === 3 && (
              <Card className="p-6">
                <h2 className="font-heading text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        {item.template?.title || item.product?.name} x{item.quantity}
                      </span>
                      <span className="font-medium">
                        {((item.template?.price || item.product?.price || 0) * item.quantity).toLocaleString()} DZD
                      </span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium">{subtotal.toLocaleString()} DZD</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee ({wilayaData?.name || "---"})</span>
                    <span className="font-medium">{deliveryFee.toLocaleString()} DZD</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary" data-testid="text-total">{total.toLocaleString()} DZD</span>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg mt-4">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          Pay {total.toLocaleString()} DZD when you receive your order
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex gap-4">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                  data-testid="button-back"
                >
                  Back
                </Button>
              )}
              <Button
                type="button"
                onClick={handleContinue}
                className="flex-1"
                disabled={createOrderMutation.isPending}
                data-testid="button-continue"
              >
                {step === 3 ? (createOrderMutation.isPending ? "Placing Order..." : "Place Order") : "Continue"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
