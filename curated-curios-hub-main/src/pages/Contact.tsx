import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { products } from "@/lib/store-data";
import { toast } from "@/components/ui/sonner";
import { motion } from "framer-motion";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const assetId = searchParams.get("asset");
  const asset = assetId ? products.find(p => p.id === assetId) : null;
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Your inquiry has been received. We will be in touch within 24 hours.");
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <main className="pt-28 pb-24">
      <div className="container max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16 space-y-6">
            <div className="line-gold mx-auto" />
            <h1 className="font-serif text-4xl md:text-5xl font-light">
              Inquire
            </h1>
            <p className="text-muted-foreground font-light max-w-md mx-auto">
              We welcome your interest. Please share your details and we will respond within one business day.
            </p>
          </div>

          {asset && (
            <div className="flex gap-5 p-5 border border-border/30 bg-card mb-10">
              <img src={asset.image} alt={asset.name} className="w-20 h-20 object-cover" />
              <div className="flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-[0.15em] text-primary mb-1">Inquiring about</p>
                <p className="font-serif text-lg text-foreground">{asset.name}</p>
                {asset.artist && <p className="text-sm text-muted-foreground font-light">by {asset.artist}</p>}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Name</Label>
                <Input id="name" required className="bg-card border-border/30 h-12 rounded-none font-light" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Email</Label>
                <Input id="email" type="email" required className="bg-card border-border/30 h-12 rounded-none font-light" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Subject</Label>
              <Input
                id="subject"
                defaultValue={asset ? `Inquiry: ${asset.name}` : ""}
                className="bg-card border-border/30 h-12 rounded-none font-light"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Message</Label>
              <Textarea
                id="message"
                rows={6}
                required
                placeholder="Tell us about your interest, questions, or requirements…"
                className="bg-card border-border/30 rounded-none font-light resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-primary text-primary-foreground text-[11px] tracking-[0.2em] uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Send Inquiry"}
            </button>

            <p className="text-[11px] text-muted-foreground text-center font-light">
              All inquiries are handled with complete discretion.
            </p>
          </form>
        </motion.div>
      </div>
    </main>
  );
};

export default Contact;
