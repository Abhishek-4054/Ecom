import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function CartDrawer() {
  const { items, isOpen, setCartOpen, updateQuantity, removeItem, total } = useCartStore();
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    setCartOpen(false);
    setLocation("/checkout");
  };

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-1">
          <SheetTitle className="font-display text-2xl">Shopping Cart</SheetTitle>
        </SheetHeader>
        <div className="flex flex-1 flex-col gap-5 overflow-hidden">
          <ScrollArea className="flex-1 pr-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center space-y-4 py-12">
                <div className="relative h-24 w-24 text-muted-foreground/20">
                  <div className="absolute inset-0 border-2 border-current border-dashed rounded-full animate-spin-slow" />
                </div>
                <p className="text-muted-foreground text-center text-lg">Your cart is empty</p>
                <Button 
                  variant="outline" 
                  onClick={() => setCartOpen(false)}
                  className="mt-4"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <ul className="flex flex-col gap-6 py-4">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-secondary">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="grid gap-1">
                        <div className="flex justify-between">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="font-medium">${(Number(item.price) * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 rounded-full"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-4 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 rounded-full"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-sm font-medium text-destructive hover:text-destructive/80"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
        {items.length > 0 && (
          <div className="space-y-4 pr-6 pt-4 pb-6">
            <Separator />
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-base font-medium">Subtotal</span>
                <span className="text-base font-medium">${total().toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
            </div>
            <Button className="w-full" size="lg" onClick={handleCheckout}>
              Checkout
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
