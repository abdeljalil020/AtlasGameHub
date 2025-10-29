import CheckoutSteps from "../CheckoutSteps";
import { useState } from "react";

export default function CheckoutStepsExample() {
  const [step, setStep] = useState(1);

  return (
    <div className="p-8 max-w-2xl">
      <CheckoutSteps currentStep={step} onStepChange={setStep} />
    </div>
  );
}
