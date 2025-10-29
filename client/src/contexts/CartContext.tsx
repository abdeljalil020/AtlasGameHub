import { createContext, useContext, useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { CartItem, Template, Product } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  addTemplate: (template: Template) => Promise<void>;
  addProduct: (product: Product) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [enrichedItems, setEnrichedItems] = useState<(CartItem & { template?: Template; product?: Product })[]>([]);

  const { data: cartItems = [], isLoading } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  const { data: templates = [] } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  useEffect(() => {
    if (cartItems && templates && products) {
      const enriched = cartItems.map((item) => {
        if (item.templateId) {
          const template = templates.find((t) => t.id === item.templateId);
          return { ...item, template };
        }
        if (item.productId) {
          const product = products.find((p) => p.id === item.productId);
          return { ...item, product };
        }
        return item;
      });
      setEnrichedItems(enriched);
    }
  }, [cartItems?.length, templates?.length, products?.length]);

  const addToCartMutation = useMutation({
    mutationFn: async (data: { templateId?: number; productId?: number; quantity: number }) =>
      apiRequest("/api/cart", "POST", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: "Item successfully added to your cart",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      });
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) =>
      apiRequest(`/api/cart/${id}`, "PATCH", { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (id: number) => apiRequest(`/api/cart/${id}`, "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Removed from cart",
        description: "Item removed from your cart",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove item",
        variant: "destructive",
      });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => apiRequest("/api/cart", "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const addTemplate = async (template: Template) => {
    await addToCartMutation.mutateAsync({ templateId: template.id, quantity: 1 });
  };

  const addProduct = async (product: Product) => {
    await addToCartMutation.mutateAsync({ productId: product.id, quantity: 1 });
  };

  const updateQuantity = async (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      await removeItemMutation.mutateAsync(itemId);
    } else {
      await updateQuantityMutation.mutateAsync({ id: itemId, quantity });
    }
  };

  const removeItem = async (itemId: number) => {
    await removeItemMutation.mutateAsync(itemId);
  };

  const clearCart = async () => {
    await clearCartMutation.mutateAsync();
  };

  const itemCount = enrichedItems.reduce((sum, item) => sum + item.quantity, 0);
  
  const subtotal = enrichedItems.reduce((sum, item) => {
    const price = item.template?.price || item.product?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items: enrichedItems,
        isLoading,
        addTemplate,
        addProduct,
        updateQuantity,
        removeItem,
        clearCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
