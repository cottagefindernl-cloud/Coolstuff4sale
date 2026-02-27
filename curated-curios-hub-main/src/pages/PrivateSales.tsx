import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/store-data";
import { motion } from "framer-motion";

const PrivateSales = () => {
  const privateItems = products.filter(p => p.category === "private");

  return (
    <main className="pt-28 pb-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="line-gold mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-light mb-4">
            Private Sales
          </h1>
          <p className="text-muted-foreground font-light max-w-lg mx-auto leading-relaxed">
            Selected pieces from distinguished private collections. 
            Each item is available exclusively through direct inquiry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16 max-w-4xl mx-auto">
          {privateItems.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {privateItems.length === 0 && (
          <p className="text-center text-muted-foreground py-24 font-light">No private sales at this time.</p>
        )}
      </div>
    </main>
  );
};

export default PrivateSales;
