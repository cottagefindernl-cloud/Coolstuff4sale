import { useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/store-data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const Collections = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filtered = activeCategory === "all"
    ? products.filter(p => p.category !== "private")
    : products.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-28 pb-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="line-gold mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-light mb-4">
            Collections
          </h1>
          <p className="text-muted-foreground font-light">Curated assets for the discerning investor</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <button
            onClick={() => setSearchParams({})}
            className={cn(
              "text-[11px] tracking-[0.2em] uppercase transition-all duration-300 pb-1 border-b",
              activeCategory === "all"
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-foreground"
            )}
          >
            All
          </button>
          {categories.filter(c => c.id !== "private").map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSearchParams({ category: cat.id })}
              className={cn(
                "text-[11px] tracking-[0.2em] uppercase transition-all duration-300 pb-1 border-b",
                activeCategory === cat.id
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-24 font-light">No assets in this category.</p>
        )}
      </div>
    </main>
  );
};

export default Collections;
