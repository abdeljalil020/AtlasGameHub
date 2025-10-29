import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";

interface CartItemProps {
  id: string;
  name: string;
  specs?: string;
  price: number;
  quantity: number;
  image?: string;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export default function CartItem({
  id,
  name,
  specs,
  price,
  quantity,
  image,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex gap-4 border-b pb-4 last:border-0">
      {image && (
        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
          <img src={image} alt={name} className="h-full w-full object-cover" data-testid={`img-cart-${id}`} />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-sm line-clamp-2" data-testid={`text-cart-name-${id}`}>
              {name}
            </h4>
            {specs && <p className="text-xs text-muted-foreground mt-1">{specs}</p>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => {
              onRemove?.(id);
              console.log(`Remove item: ${id}`);
            }}
            data-testid={`button-remove-${id}`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                if (quantity > 1) {
                  onQuantityChange?.(id, quantity - 1);
                  console.log(`Decrease quantity: ${id}`);
                }
              }}
              disabled={quantity <= 1}
              data-testid={`button-decrease-${id}`}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm font-semibold" data-testid={`text-quantity-${id}`}>
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                onQuantityChange?.(id, quantity + 1);
                console.log(`Increase quantity: ${id}`);
              }}
              data-testid={`button-increase-${id}`}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <p className="font-heading text-lg font-bold" data-testid={`text-price-${id}`}>
            {(price * quantity).toLocaleString()} DZD
          </p>
        </div>
      </div>
    </div>
  );
}
