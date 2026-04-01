import { useState } from "react";
import { blueprints } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ZoomIn, ZoomOut, Download, Filter } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

const types = ["1BHK", "2BHK", "3BHK", "Villa", "Duplex"] as const;

export default function Blueprints() {
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [selectedBlueprint, setSelectedBlueprint] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const { saveToFolder, collections } = useApp();

  const filtered = typeFilter === "All" ? blueprints : blueprints.filter((b) => b.type === typeFilter);
  const detail = selectedBlueprint ? blueprints.find((b) => b.id === selectedBlueprint) : null;

  if (detail) {
    return (
      <div className="container py-8">
        <Button variant="ghost" onClick={() => { setSelectedBlueprint(null); setZoom(1); }} className="mb-4">← Back to Blueprints</Button>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border">
              <div className="flex items-center justify-between border-b bg-muted px-4 py-2">
                <span className="font-medium">{detail.title}</span>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}><ZoomOut className="h-4 w-4" /></Button>
                  <span className="text-sm">{Math.round(zoom * 100)}%</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.min(3, zoom + 0.25))}><ZoomIn className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="overflow-auto bg-card p-6" style={{ maxHeight: "600px" }}>
                <img src={detail.image} alt={detail.title} style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }} className="transition-transform" />
              </div>
            </div>
          </div>
          <div>
            <Badge>{detail.type}</Badge>
            <h1 className="mt-2 font-display text-2xl font-bold">{detail.title}</h1>
            <p className="mt-2 text-muted-foreground">Area: {detail.area}</p>
            <div className="mt-4 flex flex-col gap-3">
              <Button className="gap-2" onClick={() => toast.success("Download started (simulated)")}>
                <Download className="h-4 w-4" /> Download Blueprint
              </Button>
              <Button variant="outline" onClick={() => {
                saveToFolder(collections[0].id, { id: detail.id, type: "blueprint", title: detail.title, image: detail.image });
                toast.success(`${detail.title} saved to ${collections[0].name}`);
              }}>Save to Collection</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">Blueprint Viewer</h1>
      <p className="mt-1 text-muted-foreground">Browse floor plans organized by house size</p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Button variant={typeFilter === "All" ? "default" : "outline"} size="sm" onClick={() => setTypeFilter("All")}>All</Button>
        {types.map((t) => (
          <Button key={t} variant={typeFilter === t ? "default" : "outline"} size="sm" onClick={() => setTypeFilter(t)}>{t}</Button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bp) => (
          <Card key={bp.id} className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg" onClick={() => setSelectedBlueprint(bp.id)}>
            <div className="aspect-video overflow-hidden">
              <img src={bp.image} alt={bp.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
            </div>
            <CardContent className="p-4">
              <Badge variant="secondary">{bp.type}</Badge>
              <h3 className="mt-1 font-display font-semibold">{bp.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{bp.area}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
