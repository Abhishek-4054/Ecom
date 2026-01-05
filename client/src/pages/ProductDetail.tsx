import { useRoute } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, ShieldCheck, Truck } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const id = parseInt(params?.id || "0");
  const { data: product, isLoading, error } = useProduct(id);
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-48" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Section */}
        <div className="relative aspect-square bg-secondary rounded-3xl overflow-hidden shadow-sm">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <Badge variant="secondary" className="mb-4 text-primary bg-primary/10 hover:bg-primary/20 transition-colors">
              {product.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              {product.name}
            </h1>
            <p className="text-3xl font-medium text-foreground">${product.price}</p>
          </div>

          <div className="prose prose-stone text-muted-foreground mb-8">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6">
            <Button
              size="lg"
              className="w-full md:w-auto min-w-[200px] h-14 text-lg rounded-full"
              onClick={handleAddToCart}
              disabled={added}
            >
              {added ? (
                <>
                  <Check className="mr-2 h-5 w-5" /> Added to Cart
                </>
              ) : (
                "Add to Cart"
              )}
            </Button>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t">
              <div className="flex items-start gap-3">
                <Truck className="h-6 w-6 text-primary/60 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">Free Shipping</h4>
                  <p className="text-xs text-muted-foreground">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-6 w-6 text-primary/60 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">2 Year Warranty</h4>
                  <p className="text-xs text-muted-foreground">Full coverage included</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
