import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { products, categories, blogPosts } from "@/lib/store-data";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const featured = products.filter(p => p.category !== "private").slice(0, 6);

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(38,80%,55%) 0.5px, transparent 0)`,
          backgroundSize: '60px 60px',
        }} />

        <div className="container relative z-10 text-center py-32">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="space-y-10"
          >
            <div className="line-gold mx-auto" />

            <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-light leading-[1.05] tracking-tight">
              Curated Tangible
              <br />
              <span className="text-gold-gradient italic">Investments</span>
            </h1>

            <p className="text-muted-foreground text-base md:text-lg max-w-lg mx-auto leading-relaxed font-light">
              Art, rare spirits, collectibles, and automotive assets.
              <br className="hidden md:block" />
              Selected for their enduring value.
            </p>

            <div className="pt-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-primary hover:text-primary/80 transition-colors border-b border-primary/30 pb-2"
              >
                Explore Collection <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-border/20">
        <div className="container py-24">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-border/10">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link
                  to={`/collections?category=${cat.id}`}
                  className="group block p-10 text-center bg-background hover:bg-card transition-colors duration-500"
                >
                  <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-muted-foreground font-light tracking-wide">
                    {cat.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Assets */}
      <section className="container pb-24">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[11px] text-muted-foreground tracking-[0.2em] uppercase mb-3">Selected</p>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
              Featured Assets
            </h2>
          </div>
          <Link to="/collections" className="text-[11px] text-primary tracking-[0.15em] uppercase hover:text-primary/80 transition-colors flex items-center gap-2">
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {featured.map((product, i) => (
            <Link key={product.id} to={`/asset/${product.id}`} className="group block">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <div className="aspect-[4/5] overflow-hidden mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-1">
                  {product.artist && (
                    <p className="text-[11px] text-muted-foreground tracking-[0.15em] uppercase font-light">{product.artist}</p>
                  )}
                  <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300">{product.name}</h3>
                  <p className="text-sm text-muted-foreground font-light">
                    {product.priceOnRequest ? "Price on request" : `$${product.price?.toLocaleString()}`}
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t border-border/20 bg-card/30">
        <div className="container py-24">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="line-gold mx-auto" />
            <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground leading-snug">
              Investing in what you can{" "}
              <span className="italic text-primary">see, hold, and admire</span>
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed">
              Every asset in our collection is selected for its rarity, provenance, and potential 
              for appreciation. We believe that the finest investments are those that bring joy 
              to their custodians while preserving and growing wealth across generations.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-primary hover:text-primary/80 transition-colors"
            >
              Our Philosophy <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Journal Preview */}
      <section className="container py-24">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[11px] text-muted-foreground tracking-[0.2em] uppercase mb-3">Insights</p>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
              The Journal
            </h2>
          </div>
          <Link to="/journal" className="text-[11px] text-primary tracking-[0.15em] uppercase hover:text-primary/80 transition-colors flex items-center gap-2">
            All Articles <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[3/2] overflow-hidden mb-6">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-light">{post.category}</p>
                <h3 className="font-serif text-xl text-foreground leading-snug">{post.title}</h3>
                <p className="text-sm text-muted-foreground font-light line-clamp-2">{post.excerpt}</p>
                <p className="text-[11px] text-muted-foreground font-light">
                  {post.author} — {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Index;
