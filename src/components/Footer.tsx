import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <img src={logo} alt="HomeForge" className="h-8 w-auto object-contain" />
              <span className="font-display text-lg font-bold">HomeForge</span>
            </div>
            <p className="text-sm text-muted-foreground">Build your dream home, your way. Your complete house redevelopment platform.</p>
          </div>
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold">Explore</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/agencies" className="hover:text-primary">Agencies</Link>
              <Link to="/materials" className="hover:text-primary">Materials</Link>
              <Link to="/gallery" className="hover:text-primary">Gallery</Link>
              <Link to="/blueprints" className="hover:text-primary">Blueprints</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold">Tools</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/budget" className="hover:text-primary">Budget Planner</Link>
              <Link to="/progress" className="hover:text-primary">Project Tracker</Link>
              <Link to="/collections" className="hover:text-primary">My Collections</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>hello@homeforge.in</span>
              <span>+91 98765 43210</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          © 2026 HomeForge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
