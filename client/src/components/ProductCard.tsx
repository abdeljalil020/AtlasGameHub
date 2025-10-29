import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Wrench } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  category: string;
  keySpec: string;
  price: number;
  stock: "in_stock" | "low_stock" | "preorder" | "out_of_stock";
  image?: string;
  onAddToCart?: (id: string) => void;
  onBuildAround?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  brand,
  category,
  keySpec,
  price,
  stock,
  image,
  onAddToCart,
  onBuildAround,
}: ProductCardProps) {
  const stockBadge = {
    in_stock: { text: "In Stock", variant: "default" as const, color: "bg-green-500" },
    low_stock: { text: "Low Stock", variant: "secondary" as const, color: "bg-yellow-500" },
    preorder: { text: "Pre-order", variant: "secondary" as const, color: "bg-blue-500" },
    out_of_stock: { text: "Out of Stock", variant: "secondary" as const, color: "bg-red-500" },
  }[stock];

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-product-${id}`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-4xl text-muted-foreground">{category.charAt(0)}</span>
            </div>
          )}
          <Badge
            variant={stockBadge.variant}
            className={`absolute right-2 top-2 ${stockBadge.color} text-white`}
            data-testid={`badge-stock-${id}`}
          >
            {stockBadge.text}
          </Badge>
        </div>

        <div className="space-y-3 p-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {brand}
            </p>
            <h3 className="font-heading text-base font-semibold line-clamp-2" data-testid={`text-name-${id}`}>
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{keySpec}</p>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="font-heading text-2xl font-bold" data-testid={`text-price-${id}`}>
              {price.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">DZD</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 p-4 pt-0">
        <Button
          size="sm"
          className="flex-1"
          onClick={() => {
            onAddToCart?.(id);
            console.log(`Add to cart: ${id}`);
          }}
          disabled={stock === "out_of_stock"}
          data-testid={`button-add-cart-${id}`}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            onBuildAround?.(id);
            console.log(`Build around: ${id}`);
          }}
          data-testid={`button-build-around-${id}`}
        >
          <Wrench className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
