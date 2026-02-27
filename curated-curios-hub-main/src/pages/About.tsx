import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <main className="pt-28 pb-24">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center space-y-6">
            <div className="line-gold mx-auto" />
            <h1 className="font-serif text-4xl md:text-5xl font-light">
              About Vault
            </h1>
          </div>

          <div className="space-y-8 text-muted-foreground font-light leading-relaxed">
            <p className="text-lg text-foreground/80">
              Vault is a curated platform for tangible investment assets — a place where collectors, 
              connoisseurs, and investors discover pieces of enduring value.
            </p>
            
            <p>
              We believe that the most rewarding investments are those you can see, hold, and admire. 
              From contemporary art and rare vintages to classic automobiles and blue-chip collectibles, 
              every item in our collection is selected for its provenance, condition, and potential for appreciation.
            </p>

            <div className="border-t border-b border-border/30 py-10 space-y-6">
              <h2 className="font-serif text-2xl text-foreground font-light">Our Approach</h2>
              <div className="space-y-6">
                {[
                  { title: "Curation", text: "Every asset undergoes rigorous evaluation. We accept fewer than 5% of items submitted for consideration." },
                  { title: "Authentication", text: "Independent verification, provenance research, and condition reporting by certified experts." },
                  { title: "Discretion", text: "Private sales, confidential transactions, and white-glove service for every client." },
                  { title: "Insight", text: "Market intelligence and investment context to support informed acquisition decisions." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-6">
                    <span className="text-primary text-[11px] tracking-[0.2em] uppercase shrink-0 pt-1 w-28">{item.title}</span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <p>
              Whether you are building a collection, diversifying a portfolio, or seeking that singular 
              piece that speaks to you — we are here to guide the journey.
            </p>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/inquire"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-primary hover:text-primary/80 transition-colors border-b border-primary/30 pb-2"
            >
              Get in Touch <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default About;
