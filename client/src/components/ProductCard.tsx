import { Link } from "wouter";
import { Product } from "@shared/schema";
import { useCartStore } from "@/lib/store";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Link href={`/product/${product.id}`} className="group block cursor-pointer">
      <div className="relative overflow-hidden rounded-xl bg-secondary aspect-[4/5]">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute bottom-4 right-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg text-primary hover:bg-primary hover:text-white transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-foreground/70">{product.category}</h3>
          <p className="mt-1 text-lg font-medium text-foreground">{product.name}</p>
        </div>
        <p className="text-lg font-medium text-foreground">${product.price}</p>
      </div>
    </Link>
  );
}
