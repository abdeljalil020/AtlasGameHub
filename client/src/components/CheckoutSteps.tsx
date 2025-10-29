import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, Circle, Banknote, Store } from "lucide-react";
import WilayaSelector from "./WilayaSelector";
import { useState } from "react";

interface CheckoutStepsProps {
  currentStep: number;
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
}

export default function CheckoutSteps({ currentStep, onStepChange, onComplete }: CheckoutStepsProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    wilaya: "",
    address: "",
    deliveryMethod: "courier",
  });

  const steps = [
    { id: 1, title: "Contact" },
    { id: 2, title: "Address" },
    { id: 3, title: "Delivery" },
    { id: 4, title: "Review" },
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      onStepChange?.(currentStep + 1);
      console.log(`Move to step ${currentStep + 1}`);
    } else {
      onComplete?.();
      console.log("Complete checkout");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold ${
                  step.id <= currentStep
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted bg-background text-muted-foreground"
                }`}
                data-testid={`step-${step.id}`}
              >
                {step.id < currentStep ? <CheckCircle2 className="h-4 w-4" /> : step.id}
              </div>
              <span
                className={`hidden text-sm font-medium md:block ${
                  step.id <= currentStep ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 ${step.id < currentStep ? "bg-primary" : "bg-muted"}`} />
            )}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">{steps[currentStep - 1].title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Ahmed Benali"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+213 555 123 456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ahmed@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  data-testid="input-email"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <WilayaSelector
                value={formData.wilaya}
                onChange={(value) => setFormData({ ...formData, wilaya: value })}
              />
              <div className="space-y-2">
                <Label htmlFor="address">Delivery Address</Label>
                <textarea
                  id="address"
                  rows={4}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Street, building, apartment number..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  data-testid="input-address"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <RadioGroup
                value={formData.deliveryMethod}
                onValueChange={(value) => setFormData({ ...formData, deliveryMethod: value })}
              >
                <div className="flex items-center space-x-2 rounded-lg border p-4 hover-elevate">
                  <RadioGroupItem value="courier" id="courier" data-testid="radio-courier" />
                  <Label htmlFor="courier" className="flex flex-1 cursor-pointer items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Banknote className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Courier Delivery (COD)</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4 hover-elevate">
                  <RadioGroupItem value="pickup" id="pickup" data-testid="radio-pickup" />
                  <Label htmlFor="pickup" className="flex flex-1 cursor-pointer items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Store className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">In-Store Pickup</p>
                      <p className="text-sm text-muted-foreground">Pickup from our store in Alger or Oran</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-semibold">{formData.name || "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-semibold">{formData.phone || "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery:</span>
                  <span className="font-semibold capitalize">{formData.deliveryMethod}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Please review your information before confirming your order.
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={() => {
                  onStepChange?.(currentStep - 1);
                  console.log(`Back to step ${currentStep - 1}`);
                }}
                data-testid="button-back"
              >
                Back
              </Button>
            )}
            <Button
              className="flex-1 font-heading"
              onClick={handleNext}
              data-testid="button-next"
            >
              {currentStep === 4 ? "Confirm Order" : "Continue"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
