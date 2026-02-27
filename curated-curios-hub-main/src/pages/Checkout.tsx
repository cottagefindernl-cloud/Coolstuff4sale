import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <main className="pt-24 pb-20 container text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Link to="/shop" className="text-primary hover:underline">Browse the Collection</Link>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Order placed successfully! We'll be in touch shortly.");
      clearCart();
      setSubmitting(false);
    }, 1500);
  };

  return (
    <main className="pt-24 pb-20">
      <div className="container max-w-4xl">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" /> Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">
          <span className="text-gold-gradient">Checkout</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="space-y-4 p-6 rounded-lg border border-border/50 bg-card">
              <h2 className="font-serif text-lg font-semibold text-foreground">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-xs uppercase tracking-wider text-muted-foreground">First Name</Label>
                  <Input id="firstName" required className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</Label>
                  <Input id="lastName" required className="bg-secondary border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground">Email</Label>
                <Input id="email" type="email" required className="bg-secondary border-border" />
              </div>
            </div>

            <div className="space-y-4 p-6 rounded-lg border border-border/50 bg-card">
              <h2 className="font-serif text-lg font-semibold text-foreground">Shipping Address</h2>
              <div className="space-y-2">
                <Label htmlFor="address" className="text-xs uppercase tracking-wider text-muted-foreground">Address</Label>
                <Input id="address" required className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-xs uppercase tracking-wider text-muted-foreground">City</Label>
                  <Input id="city" required className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state" className="text-xs uppercase tracking-wider text-muted-foreground">State</Label>
                  <Input id="state" required className="bg-secondary border-border" />
                </div>
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <Label htmlFor="zip" className="text-xs uppercase tracking-wider text-muted-foreground">ZIP</Label>
                  <Input id="zip" required className="bg-secondary border-border" />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-gold-gradient text-primary-foreground py-6 text-sm tracking-widest uppercase hover:opacity-90"
            >
              <Lock className="h-4 w-4 mr-2" />
              {submitting ? "Processing..." : `Pay $${total.toLocaleString()}`}
            </Button>
            <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
              <Lock className="h-3 w-3" /> Secure, encrypted checkout
            </p>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-border/50 bg-card p-6 space-y-4 sticky top-24">
              <h2 className="font-serif text-lg font-semibold text-foreground">Order Summary</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.product.name}</p>
                      <p className="text-sm text-primary">${item.product.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border/50 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-primary text-xs">Insured & Free</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border/50">
                  <span className="font-serif font-semibold text-foreground">Total</span>
                  <span className="font-serif text-xl font-bold text-primary">${total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
