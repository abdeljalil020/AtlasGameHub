import ProductCard from "../ProductCard";

export default function ProductCardExample() {
  return (
    <div className="p-8">
      <ProductCard
        id="rtx-4070-ti"
        name="GeForce RTX 4070 Ti GAMING X TRIO"
        brand="MSI"
        category="GPU"
        keySpec="12GB GDDR6X"
        price={185000}
        stock="in_stock"
      />
    </div>
  );
}
