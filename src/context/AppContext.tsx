import React, { createContext, useContext, useState, ReactNode } from "react";
import { Material } from "@/data/mockData";

export interface CartItem {
  material: Material;
  quantity: number;
}

export interface CollectionFolder {
  id: string;
  name: string;
  items: { id: string; type: "project" | "material" | "blueprint"; title: string; image: string }[];
}

interface AppState {
  cart: CartItem[];
  addToCart: (material: Material) => void;
  removeFromCart: (materialId: string) => void;
  updateQuantity: (materialId: string, qty: number) => void;
  clearCart: () => void;
  totalBudget: number;
  setTotalBudget: (b: number) => void;
  budgetBreakdown: Record<string, number>;
  setBudgetCategory: (cat: string, amount: number) => void;
  collections: CollectionFolder[];
  createFolder: (name: string) => void;
  deleteFolder: (id: string) => void;
  renameFolder: (id: string, name: string) => void;
  saveToFolder: (folderId: string, item: CollectionFolder["items"][0]) => void;
  removeFromFolder: (folderId: string, itemId: string) => void;
}

const AppContext = createContext<AppState | null>(null);

const defaultBreakdown: Record<string, number> = {
  Construction: 40,
  Materials: 25,
  Labor: 15,
  Interiors: 12,
  Miscellaneous: 8,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [totalBudget, setTotalBudget] = useState(5000000);
  const [budgetBreakdown, setBudgetBreakdown] = useState(defaultBreakdown);
  const [collections, setCollections] = useState<CollectionFolder[]>([
    { id: "default", name: "My Favorites", items: [] },
  ]);

  const addToCart = (material: Material) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.material.id === material.id);
      if (existing) return prev.map((c) => c.material.id === material.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { material, quantity: 1 }];
    });
  };

  const removeFromCart = (materialId: string) => setCart((prev) => prev.filter((c) => c.material.id !== materialId));
  const updateQuantity = (materialId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(materialId);
    setCart((prev) => prev.map((c) => c.material.id === materialId ? { ...c, quantity: qty } : c));
  };
  const clearCart = () => setCart([]);

  const setBudgetCategory = (cat: string, amount: number) => setBudgetBreakdown((prev) => ({ ...prev, [cat]: amount }));

  const createFolder = (name: string) => setCollections((prev) => [...prev, { id: Date.now().toString(), name, items: [] }]);
  const deleteFolder = (id: string) => setCollections((prev) => prev.filter((f) => f.id !== id));
  const renameFolder = (id: string, name: string) => setCollections((prev) => prev.map((f) => f.id === id ? { ...f, name } : f));
  const saveToFolder = (folderId: string, item: CollectionFolder["items"][0]) => {
    setCollections((prev) => prev.map((f) => {
      if (f.id !== folderId) return f;
      if (f.items.some((i) => i.id === item.id)) return f;
      return { ...f, items: [...f.items, item] };
    }));
  };
  const removeFromFolder = (folderId: string, itemId: string) => {
    setCollections((prev) => prev.map((f) => f.id === folderId ? { ...f, items: f.items.filter((i) => i.id !== itemId) } : f));
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalBudget, setTotalBudget, budgetBreakdown, setBudgetCategory, collections, createFolder, deleteFolder, renameFolder, saveToFolder, removeFromFolder }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
