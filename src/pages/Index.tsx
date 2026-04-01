import { Link } from "react-router-dom";
import { Building2, Package, Wallet, BarChart3, ArrowRight, Star, ChevronLeft, ChevronRight, MessageSquare, Hammer, Landmark, HardHat, Paintbrush, KeyRound, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects, testimonials } from "@/data/mockData";
import { useState } from "react";

const overviewCards = [
  { icon: Building2, title: "Browse Agencies", desc: "Find architects, contractors, designers & more", to: "/agencies", color: "bg-primary" },
  { icon: Package, title: "Shop Materials", desc: "Quality building materials at best prices", to: "/materials", color: "bg-secondary" },
  { icon: Wallet, title: "Plan Budget", desc: "Set and manage your construction budget", to: "/budget", color: "bg-accent" },
  { icon: BarChart3, title: "Track Progress", desc: "Monitor every phase of your project", to: "/progress", color: "bg-forest" },
];

const processSteps = [
  { icon: MessageSquare, title: "Consultation", desc: "We understand your vision, needs, and budget through a detailed discussion." },
  { icon: Hammer, title: "Demolition", desc: "Safe and efficient dismantling of existing structures to prepare the site." },
  { icon: Landmark, title: "Foundation", desc: "Laying a rock-solid foundation engineered for strength and longevity." },
  { icon: HardHat, title: "Structure", desc: "Building walls, columns, slabs and roofing with quality materials." },
  { icon: Paintbrush, title: "Interiors", desc: "Designing beautiful interiors — flooring, paint, fixtures, and furnishing." },
  { icon: KeyRound, title: "Handover", desc: "Final inspection, quality checks, and handing over the keys to your dream home." },
];

export default function Index() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const visibleProjects = projects.slice(carouselIdx, carouselIdx + 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
        <div className="container relative z-10 text-center">
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl animate-fade-in">
            Build Your Dream Home,{" "}
            <span className="text-primary">Your Way</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: "0.15s" }}>
            Your complete platform for house redevelopment — from finding the right agencies to tracking every brick laid.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/agencies">
              <Button size="lg" className="gap-2">
                Explore Agencies <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline">View Projects</Button>
            </Link>
          </div>
        </div>
        
      </section>

      {/* Overview Cards */}
      <section className="container -mt-10 relative z-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewCards.map((card) => (
            <Link key={card.to} to={card.to}>
              <Card className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.color} text-primary-foreground`}>
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold">{card.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{card.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects Carousel */}
      <section className="container py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold">Featured Projects</h2>
            <p className="mt-1 text-muted-foreground">Completed homes that inspire</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => setCarouselIdx(Math.max(0, carouselIdx - 1))} disabled={carouselIdx === 0}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setCarouselIdx(Math.min(projects.length - 3, carouselIdx + 1))} disabled={carouselIdx >= projects.length - 3}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {visibleProjects.map((project) => (
            <Link key={project.id} to="/gallery">
              <Card className="group overflow-hidden transition-all hover:shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img src={project.images[0]} alt={project.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-display font-semibold">{project.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{project.style} • {project.area}</p>
                  <p className="mt-1 text-sm font-medium text-primary">{project.budget}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Process Timeline */}
      <section className="container py-16">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold">How We Rebuild Your Home</h2>
          <p className="mx-auto mt-2 max-w-lg text-muted-foreground">From the first conversation to handing over the keys — here's our proven process.</p>
        </div>
        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block" />
          {/* Timeline line - mobile */}
          <div className="absolute left-7 top-0 block h-full w-0.5 bg-border md:hidden" />
          <div className="flex flex-col gap-8 md:gap-12">
            {processSteps.map((step, i) => (
              <div key={i} className={`relative flex items-start gap-4 md:flex-row md:items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                {/* Mobile & Desktop icon */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-lg">
                  <step.icon className="h-6 w-6" />
                </div>
                {/* Content */}
                <div className={`flex-1 rounded-xl border bg-card p-4 shadow-sm md:${i % 2 === 1 ? "text-right" : "text-left"}`}>
                  <span className="mb-1 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">Step {i + 1}</span>
                  <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
                </div>
                {/* Spacer for desktop zigzag */}
                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Embed Section */}
      <section className="bg-muted py-16">
        <div className="container text-center">
          <h2 className="mb-2 font-display text-3xl font-bold">See Our Work in Action</h2>
          <p className="mx-auto mb-8 max-w-lg text-muted-foreground">Watch how we transform houses into dream homes.</p>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border bg-card shadow-lg">
            <div className="flex aspect-video items-center justify-center bg-muted/50">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Play className="h-8 w-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Video coming soon — paste a YouTube link here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 text-center font-display text-3xl font-bold">What Our Customers Say</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Card key={i} className="transition-all hover:shadow-md">
                <CardContent className="p-6">
                  <div className="mb-3 flex gap-1">
                    {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-warm-gold text-warm-gold" />)}
                  </div>
                  <p className="text-sm text-muted-foreground">"{t.text}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{t.avatar}</div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16 text-center">
        <h2 className="font-display text-3xl font-bold">Ready to Build Your Dream Home?</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">Start by browsing agencies, setting your budget, or exploring completed projects for inspiration.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link to="/agencies"><Button size="lg">Find an Agency</Button></Link>
          <Link to="/budget"><Button size="lg" variant="outline">Plan Your Budget</Button></Link>
        </div>
      </section>
    </div>
  );
}
