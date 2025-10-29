import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Minus, Plus, Trash2, Package } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Separator } from "@/components/ui/separator";
import { useLocation } from "wouter";

export default function CartSheet() {
  const { items: enrichedItems, itemCount, subtotal, updateQuantity, removeItem, isLoading } = useCart();
  const [, setLocation] = useLocation();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative" data-testid="button-cart">
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
              data-testid="badge-cart-count"
            >
              {itemCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full mt-6">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-muted-foreground">Loading cart...</p>
            </div>
          ) : enrichedItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4" data-testid="empty-cart">
              <Package className="h-16 w-16 text-muted-foreground/50" />
              <p className="text-lg text-muted-foreground">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">Add some gaming PCs to get started!</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                {enrichedItems.map((item) => {
                  const name = item.template?.title || item.product?.name || "Unknown Item";
                  const price = item.template?.price || item.product?.price || 0;
                  const image = item.template?.image || item.product?.image;

                  return (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 rounded-lg bg-muted/50"
                      data-testid={`cart-item-${item.id}`}
                    >
                      {image && (
                        <img
                          src={image}
                          alt={name}
                          className="h-20 w-20 rounded-md object-cover"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate" data-testid={`cart-item-name-${item.id}`}>
                          {name}
                        </h4>
                        {item.template && "target" in item.template && "resolution" in item.template && (
                          <p className="text-sm text-muted-foreground">
                            {item.template.target} • {item.template.resolution}
                          </p>
                        )}
                        <p className="font-bold mt-1" data-testid={`cart-item-price-${item.id}`}>
                          {price.toLocaleString()} DZD
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium" data-testid={`quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 ml-auto text-destructive"
                            onClick={() => removeItem(item.id)}
                            data-testid={`button-remove-${item.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium">Subtotal</span>
                  <span className="text-2xl font-bold" data-testid="cart-subtotal">
                    {subtotal.toLocaleString()} DZD
                  </span>
                </div>
                <Separator />
                <Button 
                  className="w-full font-heading" 
                  size="lg" 
                  data-testid="button-checkout"
                  onClick={() => setLocation("/checkout")}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
