import CartItem from "../CartItem";

export default function CartItemExample() {
  return (
    <div className="p-8 max-w-2xl space-y-4">
      <CartItem
        id="rtx-4070"
        name="MSI GeForce RTX 4070 Gaming X Trio"
        specs="12GB GDDR6X, Boost Clock 2610 MHz"
        price={125000}
        quantity={1}
      />
      <CartItem
        id="ryzen-7"
        name="AMD Ryzen 7 5800X Processor"
        specs="8 Cores, 16 Threads, 3.8GHz Base"
        price={42000}
        quantity={1}
      />
    </div>
  );
}
