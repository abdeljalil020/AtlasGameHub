import OrderTracking from "../OrderTracking";

export default function OrderTrackingExample() {
  return (
    <div className="p-8 max-w-2xl">
      <OrderTracking
        orderId="ATL-2025-001234"
        status="assembling"
        tracking="YDN-DZ-789456123"
        items={[
          { name: "AMD Ryzen 7 5800X", quantity: 1, price: 42000 },
          { name: "RTX 4070 Gaming X Trio", quantity: 1, price: 125000 },
          { name: "G.Skill Ripjaws V 32GB DDR4", quantity: 1, price: 18000 },
          { name: "Samsung 970 EVO 1TB", quantity: 1, price: 18000 },
        ]}
        total={203000}
      />
    </div>
  );
}
