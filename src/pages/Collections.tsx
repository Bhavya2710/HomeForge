import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FolderPlus, Trash2, Pencil, X } from "lucide-react";
import { toast } from "sonner";

export default function Collections() {
  const { collections, createFolder, deleteFolder, renameFolder, removeFromFolder } = useApp();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">My Collections</h1>
      <p className="mt-1 text-muted-foreground">Organize and save designs, materials, and blueprints</p>

      <div className="mt-6 flex gap-3">
        <Input placeholder="New folder name..." value={newName} onChange={(e) => setNewName(e.target.value)} className="max-w-xs" />
        <Button onClick={() => { if (newName.trim()) { createFolder(newName.trim()); setNewName(""); toast.success("Folder created"); } }} className="gap-2">
          <FolderPlus className="h-4 w-4" /> Create Folder
        </Button>
      </div>

      <div className="mt-8 space-y-6">
        {collections.map((folder) => (
          <Card key={folder.id}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                {editingId === folder.id ? (
                  <div className="flex items-center gap-2">
                    <Input value={editName} onChange={(e) => setEditName(e.target.value)} className="h-8 w-48" />
                    <Button size="sm" onClick={() => { renameFolder(folder.id, editName); setEditingId(null); }}>Save</Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}><X className="h-4 w-4" /></Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-semibold">{folder.name}</h3>
                    <Badge variant="secondary">{folder.items.length} items</Badge>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(folder.id); setEditName(folder.name); }}>
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </div>
                )}
                {folder.id !== "default" && (
                  <Button variant="ghost" size="icon" onClick={() => { deleteFolder(folder.id); toast.success("Folder deleted"); }}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>

              {folder.items.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No items saved yet. Browse projects, materials, or blueprints to save them here.</p>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {folder.items.map((item) => (
                    <div key={item.id} className="group relative overflow-hidden rounded-lg border">
                      <img src={item.image} alt={item.title} className="aspect-video w-full object-cover" />
                      <div className="p-2">
                        <Badge variant="outline" className="mb-1 text-xs">{item.type}</Badge>
                        <p className="text-sm font-medium">{item.title}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-6 w-6 opacity-0 group-hover:opacity-100 bg-background/80" onClick={() => removeFromFolder(folder.id, item.id)}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
