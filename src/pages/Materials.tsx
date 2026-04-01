import { useState } from "react";
import { materials, MaterialCategory } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Plus, Minus, Trash2, Filter, Sparkles, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

const categories: MaterialCategory[] = ["Cement", "Bricks", "Tiles", "Paints", "Plumbing", "Electrical", "Wood", "Hardware", "Furniture", "Paintings", "Chandeliers", "Décor"];

const luxuryItems = materials.filter((m) => m.price >= 50000 && m.inStock).sort((a, b) => b.price - a.price).slice(0, 6);

export default function Materials() {
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory | "All">("All");
  const [showCart, setShowCart] = useState(false);
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, totalBudget } = useApp();

  const filtered = selectedCategory === "All" ? materials : materials.filter((m) => m.category === selectedCategory);
  const cartTotal = cart.reduce((s, c) => s + c.material.price * c.quantity, 0);

  if (showCart) {
    return (
      <div className="container py-8">
        <Button variant="ghost" onClick={() => setShowCart(false)} className="mb-4">← Back to Shop</Button>
        <h1 className="font-display text-3xl font-bold">Shopping Cart</h1>
        {cart.length === 0 ? (
          <p className="mt-6 text-muted-foreground">Your cart is empty.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {cart.map((item) => (
              <Card key={item.material.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <img src={item.material.image} alt={item.material.name} className="h-16 w-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.material.name}</h3>
                    <p className="text-sm text-muted-foreground">₹{item.material.price} / {item.material.unit}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.material.id, item.quantity - 1)}><Minus className="h-3 w-3" /></Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.material.id, item.quantity + 1)}><Plus className="h-3 w-3" /></Button>
                  </div>
                  <span className="w-24 text-right font-semibold">₹{(item.material.price * item.quantity).toLocaleString()}</span>
                  <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.material.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </CardContent>
              </Card>
            ))}
            <div className="mt-6 rounded-xl border bg-card p-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span><span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                <span>Budget</span><span>₹{totalBudget.toLocaleString()}</span>
              </div>
              {cartTotal > totalBudget * 0.25 && (
                <p className="mt-2 text-sm text-destructive font-medium">⚠ Material spending exceeds 25% of your total budget!</p>
              )}
              <div className="mt-4 flex gap-3">
                <Button className="flex-1">Checkout</Button>
                <Button variant="outline" onClick={clearCart}>Clear Cart</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Materials Shop</h1>
          <p className="mt-1 text-muted-foreground">Quality building materials at your fingertips</p>
        </div>
        <Button variant="outline" className="gap-2" onClick={() => setShowCart(true)}>
          <ShoppingCart className="h-4 w-4" />
          Cart ({cart.reduce((s, c) => s + c.quantity, 0)})
          {cartTotal > 0 && <span className="text-primary font-semibold">₹{cartTotal.toLocaleString()}</span>}
        </Button>
      </div>

      {/* Luxury Showcase Section */}
      {selectedCategory === "All" && (
        <div className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-warm-gold/30 bg-gradient-to-br from-warm-gold/10 via-card to-accent/10 p-6">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-warm-gold/10 blur-3xl" />
            <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-warm-gold" />
                <h2 className="font-display text-xl font-bold">Luxury Collection</h2>
                <Badge className="bg-warm-gold text-foreground border-0 font-bold text-xs">PREMIUM</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-5">Handpicked premium pieces for distinguished homes</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {luxuryItems.map((material) => (
                  <div
                    key={material.id}
                    className="group flex gap-3 rounded-xl border border-warm-gold/20 bg-card/80 p-3 backdrop-blur-sm transition-all hover:border-warm-gold/50 hover:shadow-lg hover:shadow-warm-gold/10"
                  >
                    <img
                      src={material.image}
                      alt={material.name}
                      className="h-20 w-20 rounded-lg object-cover ring-1 ring-warm-gold/20"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <p className="text-xs font-medium text-warm-gold">{material.category}</p>
                        <h3 className="font-semibold text-sm leading-tight line-clamp-2">{material.name}</h3>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-primary">₹{material.price.toLocaleString()}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs border-warm-gold/30 hover:bg-warm-gold/10"
                          onClick={() => { addToCart(material); toast.success(`${material.name} added to cart`); }}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Button variant={selectedCategory === "All" ? "default" : "outline"} size="sm" onClick={() => setSelectedCategory("All")}>All</Button>
        {categories.map((cat) => (
          <Button key={cat} variant={selectedCategory === cat ? "default" : "outline"} size="sm" onClick={() => setSelectedCategory(cat)}>{cat}</Button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((material) => (
          <Card key={material.id} className="overflow-hidden transition-all hover:shadow-md">
            <div className="aspect-square overflow-hidden">
              <img src={material.image} alt={material.name} className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-4">
              <div className="flex gap-1.5 mb-1">
                <Badge variant="secondary">{material.category}</Badge>
                {material.price >= 50000 && (
                  <Badge className="bg-warm-gold text-foreground border-0 font-bold tracking-wide">✦ Luxury</Badge>
                )}
              </div>
              <h3 className="font-semibold text-sm">{material.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{material.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-primary">₹{material.price.toLocaleString()}</span>
                  <span className="text-xs text-muted-foreground"> / {material.unit}</span>
                </div>
                <Button size="sm" disabled={!material.inStock} onClick={() => { addToCart(material); toast.success(`${material.name} added to cart`); }}>
                  {material.inStock ? "Add" : "Out of Stock"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
