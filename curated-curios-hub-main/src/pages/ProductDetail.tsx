import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "@/lib/store-data";
import { ArrowLeft, Shield, Award, FileText } from "lucide-react";
import { motion } from "framer-motion";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="pt-28 pb-24 container text-center">
        <p className="text-muted-foreground font-light">Asset not found.</p>
        <Link to="/collections" className="text-primary hover:text-primary/80 mt-4 inline-block text-sm">Back to Collections</Link>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-24">
      <div className="container">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-[11px] text-muted-foreground hover:text-primary transition-colors mb-12 tracking-[0.15em] uppercase"
        >
          <ArrowLeft className="h-3 w-3" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/5] overflow-hidden"
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary">
                {product.category === "private" ? "Private Sale" : product.category}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-light text-foreground leading-snug">{product.name}</h1>
              {product.artist && (
                <p className="text-muted-foreground font-light">by {product.artist}</p>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed font-light">{product.description}</p>

            {/* Details */}
            <div className="space-y-4 py-6 border-t border-b border-border/30">
              {product.condition && (
                <div className="flex justify-between">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Condition</span>
                  <span className="text-sm text-foreground font-light">{product.condition}</span>
                </div>
              )}
              {product.rarity && (
                <div className="flex justify-between">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Rarity</span>
                  <span className="text-sm text-foreground font-light">{product.rarity}</span>
                </div>
              )}
              {product.provenance && (
                <div className="flex justify-between items-start gap-8">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground shrink-0">Provenance</span>
                  <span className="text-sm text-foreground font-light text-right">{product.provenance}</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div>
              {product.priceOnRequest ? (
                <p className="font-serif text-2xl text-foreground font-light italic">Price on request</p>
              ) : (
                <p className="font-serif text-3xl text-primary font-light">
                  ${product.price?.toLocaleString()}
                </p>
              )}
            </div>

            {/* Investment Note */}
            {product.investmentNote && (
              <div className="bg-card border border-border/30 p-5">
                <p className="text-[11px] uppercase tracking-[0.15em] text-primary mb-2">Investment Insight</p>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{product.investmentNote}</p>
              </div>
            )}

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <Link
                to={`/inquire?asset=${product.id}`}
                className="block w-full text-center py-4 bg-primary text-primary-foreground text-[11px] tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
              >
                {product.priceOnRequest ? "Request Information" : "Acquire This Asset"}
              </Link>
              <Link
                to={`/inquire?asset=${product.id}`}
                className="block w-full text-center py-4 border border-border/50 text-foreground text-[11px] tracking-[0.2em] uppercase hover:border-primary/40 transition-colors"
              >
                Schedule Viewing
              </Link>
            </div>

            {/* Trust */}
            <div className="flex gap-8 pt-4">
              {[
                { icon: Shield, label: "Authenticated" },
                { icon: FileText, label: "Provenance Verified" },
                { icon: Award, label: "Insured" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="h-3.5 w-3.5 text-primary" />
                  <span className="text-[10px] text-muted-foreground tracking-wide uppercase">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
