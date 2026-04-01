import { useState } from "react";
import { agencies, AgencyCategory } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Filter } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

const categories: AgencyCategory[] = ["Architect", "Interior Designer", "Contractor", "Electrician", "Plumber", "Painter", "Landscaper"];

export default function Agencies() {
  const [selectedCategory, setSelectedCategory] = useState<AgencyCategory | "All">("All");
  const [selectedAgency, setSelectedAgency] = useState<string | null>(null);
  const { saveToFolder, collections } = useApp();

  const filtered = selectedCategory === "All" ? agencies : agencies.filter((a) => a.category === selectedCategory);
  const detail = selectedAgency ? agencies.find((a) => a.id === selectedAgency) : null;

  if (detail) {
    return (
      <div className="container py-8">
        <Button variant="ghost" onClick={() => setSelectedAgency(null)} className="mb-4">← Back to Directory</Button>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <img src={detail.image} alt={detail.name} className="w-full rounded-xl object-cover aspect-video" />
            {detail.portfolio.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {detail.portfolio.map((img, i) => (
                  <img key={i} src={img} alt="Portfolio" className="rounded-lg object-cover aspect-video" />
                ))}
              </div>
            )}
          </div>
          <div>
            <Badge>{detail.category}</Badge>
            <h1 className="mt-2 font-display text-3xl font-bold">{detail.name}</h1>
            <div className="mt-2 flex items-center gap-2">
              <Star className="h-5 w-5 fill-warm-gold text-warm-gold" />
              <span className="font-semibold">{detail.rating}</span>
              <span className="text-muted-foreground">({detail.reviewCount} reviews)</span>
              <Badge variant="outline">{detail.priceRange}</Badge>
            </div>
            <p className="mt-4 text-muted-foreground">{detail.description}</p>
            <h3 className="mt-6 font-display font-semibold">Services</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {detail.services.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
            </div>
            <div className="mt-6 flex gap-3">
              <Button>Contact Agency</Button>
              <Button variant="outline" onClick={() => {
                saveToFolder(collections[0].id, { id: detail.id, type: "project", title: detail.name, image: detail.image });
                toast.success(`${detail.name} saved to ${collections[0].name}`);
              }}>Save to Collection</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">Agency Directory</h1>
      <p className="mt-1 text-muted-foreground">Find the right professionals for your project</p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Button variant={selectedCategory === "All" ? "default" : "outline"} size="sm" onClick={() => setSelectedCategory("All")}>All</Button>
        {categories.map((cat) => (
          <Button key={cat} variant={selectedCategory === cat ? "default" : "outline"} size="sm" onClick={() => setSelectedCategory(cat)}>{cat}</Button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((agency) => (
          <Card key={agency.id} className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg" onClick={() => setSelectedAgency(agency.id)}>
            <div className="aspect-video overflow-hidden">
              <img src={agency.image} alt={agency.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="secondary" className="mb-1">{agency.category}</Badge>
                  <h3 className="font-display font-semibold">{agency.name}</h3>
                </div>
                <Badge variant="outline">{agency.priceRange}</Badge>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <Star className="h-4 w-4 fill-warm-gold text-warm-gold" />
                <span className="text-sm font-medium">{agency.rating}</span>
                <span className="text-xs text-muted-foreground">({agency.reviewCount})</span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{agency.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
