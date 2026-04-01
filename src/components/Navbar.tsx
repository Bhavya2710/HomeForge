import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, Home, Building2, Package, Wallet, BarChart3, Image, FolderHeart, Map } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import logo from "@/assets/logo.png";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/agencies", label: "Agencies", icon: Building2 },
  { to: "/materials", label: "Materials", icon: Package },
  { to: "/budget", label: "Budget", icon: Wallet },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/blueprints", label: "Blueprints", icon: Map },
  { to: "/collections", label: "Collections", icon: FolderHeart },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { cart } = useApp();
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="HomeForge" className="h-9 w-auto object-contain" />
          <span className="font-display text-xl font-bold text-foreground">HomeForge</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted ${location.pathname === item.to ? "bg-muted text-primary" : "text-muted-foreground"}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/materials" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            {cartCount > 0 && (
              <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent p-0 text-xs text-accent-foreground">
                {cartCount}
              </Badge>
            )}
          </Link>
          <Button className="hidden lg:inline-flex" size="sm">Get Started</Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t bg-card lg:hidden">
          <div className="container flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted ${location.pathname === item.to ? "bg-muted text-primary" : "text-muted-foreground"}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
