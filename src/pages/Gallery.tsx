import { useState } from "react";
import { projects, ProjectStyle } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, ZoomIn, ZoomOut, Map } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const styles: ProjectStyle[] = ["Modern", "Traditional", "Minimalist", "Contemporary", "Rustic"];

function BlueprintModal({ project }: { project: typeof projects[0] }) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  return (
    <>
      <Button variant="outline" size="sm" className="gap-1.5" onClick={(e) => { e.stopPropagation(); setOpen(true); }}>
        <Map className="h-3.5 w-3.5" /> View Blueprint
      </Button>
      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setZoom(1); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Map className="h-5 w-5 text-primary" />
              {project.title} — Floor Plan
            </DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground">Area: {project.area}</div>
          <div className="overflow-hidden rounded-lg border">
            <div className="flex items-center justify-between border-b bg-muted px-3 py-2">
              <span className="text-sm font-medium">Blueprint</span>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}><ZoomOut className="h-4 w-4" /></Button>
                <span className="text-xs">{Math.round(zoom * 100)}%</span>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.min(3, zoom + 0.25))}><ZoomIn className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="overflow-auto p-4" style={{ maxHeight: "450px" }}>
              <img src={project.blueprintImage} alt={`${project.title} blueprint`} style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }} className="transition-transform" />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function Gallery() {
  const [styleFilter, setStyleFilter] = useState<ProjectStyle | "All">("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const { saveToFolder, collections } = useApp();

  const filtered = styleFilter === "All" ? projects : projects.filter((p) => p.style === styleFilter);
  const detail = selectedProject ? projects.find((p) => p.id === selectedProject) : null;

  if (detail) {
    return (
      <div className="container py-8">
        <Button variant="ghost" onClick={() => { setSelectedProject(null); setZoom(1); }} className="mb-4">← Back to Gallery</Button>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="grid gap-3">
              {detail.images.map((img, i) => (
                <img key={i} src={img} alt={detail.title} className="w-full rounded-xl object-cover" />
              ))}
            </div>
          </div>
          <div>
            <Badge>{detail.style}</Badge>
            <h1 className="mt-2 font-display text-3xl font-bold">{detail.title}</h1>
            <p className="mt-3 text-muted-foreground">{detail.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted p-3"><span className="text-xs text-muted-foreground">Budget</span><p className="font-semibold">{detail.budget}</p></div>
              <div className="rounded-lg bg-muted p-3"><span className="text-xs text-muted-foreground">Area</span><p className="font-semibold">{detail.area}</p></div>
              <div className="rounded-lg bg-muted p-3"><span className="text-xs text-muted-foreground">Architect</span><p className="font-semibold">{detail.architect}</p></div>
              <div className="rounded-lg bg-muted p-3"><span className="text-xs text-muted-foreground">Designer</span><p className="font-semibold">{detail.designer}</p></div>
            </div>

            {/* Blueprint */}
            <h3 className="mt-6 font-display font-semibold">Blueprint</h3>
            <div className="mt-2 overflow-hidden rounded-xl border">
              <div className="flex items-center justify-between border-b bg-muted px-3 py-2">
                <span className="text-sm text-muted-foreground">Floor Plan</span>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}><ZoomOut className="h-4 w-4" /></Button>
                  <span className="flex items-center text-xs">{Math.round(zoom * 100)}%</span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.min(3, zoom + 0.25))}><ZoomIn className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="overflow-auto p-4" style={{ maxHeight: "400px" }}>
                <img src={detail.blueprintImage} alt="Blueprint" style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }} className="transition-transform" />
              </div>
            </div>

            <Button className="mt-4" onClick={() => {
              saveToFolder(collections[0].id, { id: detail.id, type: "project", title: detail.title, image: detail.images[0] });
              toast.success(`${detail.title} saved to ${collections[0].name}`);
            }}>Save to Collection</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">Project Gallery</h1>
      <p className="mt-1 text-muted-foreground">Browse completed projects for inspiration</p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Button variant={styleFilter === "All" ? "default" : "outline"} size="sm" onClick={() => setStyleFilter("All")}>All</Button>
        {styles.map((s) => (
          <Button key={s} variant={styleFilter === s ? "default" : "outline"} size="sm" onClick={() => setStyleFilter(s)}>{s}</Button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-lg">
            <div className="aspect-video cursor-pointer overflow-hidden" onClick={() => setSelectedProject(project.id)}>
              <img src={project.images[0]} alt={project.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
            </div>
            <CardContent className="p-4">
              <Badge variant="secondary">{project.style}</Badge>
              <h3 className="mt-1 font-display font-semibold">{project.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex gap-3 text-sm">
                  <span className="font-medium text-primary">{project.budget}</span>
                  <span className="text-muted-foreground">{project.area}</span>
                </div>
                <BlueprintModal project={project} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
