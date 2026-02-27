import { Product } from "@/lib/store-data";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
    >
      <Link to={`/asset/${product.id}`} className="group block">
        <div className="aspect-[4/5] overflow-hidden mb-6">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="space-y-2">
          {product.artist && (
            <p className="text-[11px] text-muted-foreground tracking-[0.15em] uppercase font-light">
              {product.artist}
            </p>
          )}
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground font-light">
            {product.priceOnRequest
              ? "Price on request"
              : `$${product.price?.toLocaleString()}`}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
