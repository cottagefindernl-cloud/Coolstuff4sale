import { blogPosts } from "@/lib/store-data";
import { motion } from "framer-motion";

const Blog = () => {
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
            The Journal
          </h1>
          <p className="text-muted-foreground font-light">Artist spotlights, market insights, and collector stories</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/2] overflow-hidden mb-6">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-light">{post.category}</p>
                <h2 className="font-serif text-xl text-foreground leading-snug">{post.title}</h2>
                <p className="text-sm text-muted-foreground font-light line-clamp-3">{post.excerpt}</p>
                <p className="text-[11px] text-muted-foreground font-light">
                  {post.author} — {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Blog;
