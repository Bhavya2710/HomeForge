// ---- AGENCIES ----
export type AgencyCategory = "Architect" | "Interior Designer" | "Contractor" | "Electrician" | "Plumber" | "Painter" | "Landscaper";

export interface Agency {
  id: string;
  name: string;
  category: AgencyCategory;
  rating: number;
  reviewCount: number;
  priceRange: "$" | "$$" | "$$$";
  description: string;
  services: string[];
  image: string;
  portfolio: string[];
}

export const agencies: Agency[] = [
  { id: "a1", name: "Blueprint Masters", category: "Architect", rating: 4.8, reviewCount: 124, priceRange: "$$$", description: "Award-winning architectural firm specializing in modern residential design with sustainable materials.", services: ["Residential Design", "3D Modeling", "Structural Planning", "Green Architecture"], image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=300&fit=crop", portfolio: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"] },
  { id: "a2", name: "Urban Visions", category: "Architect", rating: 4.6, reviewCount: 89, priceRange: "$$", description: "Contemporary architecture blending urban aesthetics with functional living spaces.", services: ["Urban Planning", "Renovation Design", "Interior Architecture"], image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&h=300&fit=crop", portfolio: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"] },
  { id: "a3", name: "Elegance Interiors", category: "Interior Designer", rating: 4.9, reviewCount: 203, priceRange: "$$$", description: "Luxury interior design creating bespoke living spaces that reflect your personality.", services: ["Full Home Design", "Kitchen & Bath", "Color Consultation", "Furniture Selection"], image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop", portfolio: ["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop"] },
  { id: "a4", name: "Cozy Nest Designs", category: "Interior Designer", rating: 4.5, reviewCount: 67, priceRange: "$$", description: "Creating warm, inviting interiors with a focus on comfort and functionality.", services: ["Living Room Design", "Bedroom Design", "Lighting Design"], image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a5", name: "BuildRight Contractors", category: "Contractor", rating: 4.7, reviewCount: 312, priceRange: "$$", description: "Reliable general contracting for residential projects of all sizes.", services: ["New Construction", "Renovation", "Roofing", "Foundation Work"], image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a6", name: "PowerLine Electricals", category: "Electrician", rating: 4.4, reviewCount: 156, priceRange: "$", description: "Licensed electricians for residential wiring, smart home installations, and repairs.", services: ["Wiring", "Smart Home", "Panel Upgrades", "Safety Inspections"], image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a7", name: "FlowFix Plumbing", category: "Plumber", rating: 4.3, reviewCount: 98, priceRange: "$", description: "Expert plumbing services from installations to emergency repairs.", services: ["Pipe Installation", "Bathroom Fitting", "Water Heater", "Leak Repair"], image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a8", name: "ColorSplash Painters", category: "Painter", rating: 4.6, reviewCount: 178, priceRange: "$", description: "Professional painting services with premium finishes and eco-friendly paints.", services: ["Interior Painting", "Exterior Painting", "Texture Finishes", "Wallpaper"], image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a9", name: "GreenScape Gardens", category: "Landscaper", rating: 4.8, reviewCount: 145, priceRange: "$$", description: "Transform your outdoor space with beautiful, sustainable landscaping.", services: ["Garden Design", "Hardscaping", "Irrigation", "Lawn Maintenance"], image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=300&fit=crop", portfolio: [] },
  { id: "a10", name: "Solid Foundation Co.", category: "Contractor", rating: 4.5, reviewCount: 201, priceRange: "$$$", description: "Premium construction services with a focus on quality craftsmanship.", services: ["Custom Homes", "Structural Renovation", "Extensions", "Demolition"], image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop", portfolio: [] },
];

// ---- MATERIALS ----
export type MaterialCategory = "Cement" | "Bricks" | "Tiles" | "Paints" | "Plumbing" | "Electrical" | "Wood" | "Hardware" | "Paintings" | "Chandeliers" | "Décor" | "Furniture";

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  price: number;
  unit: string;
  image: string;
  description: string;
  inStock: boolean;
}

export const materials: Material[] = [
  { id: "m1", name: "UltraTech OPC 53 Grade Cement", category: "Cement", price: 380, unit: "bag (50kg)", image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=300&fit=crop", description: "High-quality ordinary portland cement for structural work.", inStock: true },
  { id: "m2", name: "ACC PPC Cement", category: "Cement", price: 350, unit: "bag (50kg)", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&h=300&fit=crop", description: "Portland pozzolana cement ideal for general construction.", inStock: true },
  { id: "m3", name: "Red Clay Bricks (First Class)", category: "Bricks", price: 8, unit: "piece", image: "https://images.unsplash.com/photo-1590075865003-e48277faa558?w=300&h=300&fit=crop", description: "Premium quality first-class red clay bricks.", inStock: true },
  { id: "m4", name: "Fly Ash Bricks", category: "Bricks", price: 6, unit: "piece", image: "https://images.unsplash.com/photo-1590075865003-e48277faa558?w=300&h=300&fit=crop", description: "Eco-friendly fly ash bricks with uniform shape.", inStock: true },
  { id: "m5", name: "Italian Marble Floor Tiles (2x2)", category: "Tiles", price: 120, unit: "sq ft", image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=300&fit=crop", description: "Premium Italian marble tiles for elegant flooring.", inStock: true },
  { id: "m6", name: "Ceramic Wall Tiles (1x1)", category: "Tiles", price: 45, unit: "sq ft", image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=300&fit=crop", description: "Glossy ceramic tiles for kitchen and bathroom walls.", inStock: true },
  { id: "m7", name: "Asian Paints Royale (White)", category: "Paints", price: 2800, unit: "bucket (20L)", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=300&fit=crop", description: "Premium interior emulsion paint with superior finish.", inStock: true },
  { id: "m8", name: "Berger Weathercoat (Exterior)", category: "Paints", price: 3200, unit: "bucket (20L)", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=300&fit=crop", description: "Long-lasting exterior weather-proof paint.", inStock: false },
  { id: "m9", name: "CPVC Pipes (1 inch)", category: "Plumbing", price: 85, unit: "per meter", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&h=300&fit=crop", description: "Chlorinated PVC pipes for hot and cold water supply.", inStock: true },
  { id: "m10", name: "Havells 1.5 sq mm Wire", category: "Electrical", price: 1200, unit: "roll (90m)", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=300&fit=crop", description: "FR PVC insulated copper wire for house wiring.", inStock: true },
  { id: "m11", name: "Teak Wood Planks", category: "Wood", price: 3500, unit: "cu ft", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=300&fit=crop", description: "Premium seasoned teak wood for doors and furniture.", inStock: true },
  { id: "m12", name: "SS Door Hinges (4 inch)", category: "Hardware", price: 180, unit: "pair", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=300&fit=crop", description: "Heavy-duty stainless steel door hinges.", inStock: true },
  { id: "m13", name: "Royal Gold Leaf Abstract Canvas (48x60)", category: "Paintings", price: 75000, unit: "piece", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop", description: "Museum-quality hand-painted abstract with 24K gold leaf accents on Italian linen canvas.", inStock: true },
  { id: "m14", name: "Grand Venetian Crystal Chandelier (24 Light)", category: "Chandeliers", price: 185000, unit: "piece", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=300&h=300&fit=crop", description: "Handcrafted Murano glass chandelier with 24 arms, Swarovski crystals, and gold-plated frame.", inStock: true },
  { id: "m15", name: "Art Deco Cascading Chandelier (Champagne Gold)", category: "Chandeliers", price: 125000, unit: "piece", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=300&h=300&fit=crop", description: "Luxurious cascading chandelier with 200+ crystal droplets and champagne gold finish. 6ft drop.", inStock: true },
  { id: "m16", name: "Venetian Antique Gold Ornate Mirror (5ft)", category: "Décor", price: 68000, unit: "piece", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=300&h=300&fit=crop", description: "Hand-carved baroque-style mirror with antique gold finish imported from Italy.", inStock: true },
  { id: "m17", name: "Luxury Porcelain & Bronze Vase Collection", category: "Décor", price: 52000, unit: "set", image: "https://images.unsplash.com/photo-1612196808214-b7e239e5f6dc?w=300&h=300&fit=crop", description: "Exquisite hand-painted porcelain vases with bronze ormolu mounts. Set of 3.", inStock: true },
  { id: "m18", name: "Silk Brocade Curtains (9ft, Pair)", category: "Décor", price: 58000, unit: "pair", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop", description: "Pure silk brocade curtains with hand-embroidered gold zari work and tassel tiebacks.", inStock: true },
  { id: "m19", name: "Heritage Teak Wood Carved Wall Panel", category: "Décor", price: 95000, unit: "piece", image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=300&h=300&fit=crop", description: "Intricately hand-carved solid teak wall panel with traditional Indian motifs. 4x6 ft.", inStock: true },
  { id: "m20", name: "Renaissance Oil Painting — Grand Landscape (60x84)", category: "Paintings", price: 150000, unit: "piece", image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=300&h=300&fit=crop", description: "Master-artist original oil painting on Belgian linen. Museum-framed in hand-gilded Italian wood.", inStock: true },
  { id: "m21", name: "Baccarat Crystal & 24K Gold Table Lamp", category: "Décor", price: 82000, unit: "piece", image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=300&h=300&fit=crop", description: "French Baccarat crystal lamp with 24K gold-plated base and silk dupioni shade.", inStock: true },
  { id: "m22", name: "Swiss Luxury Skeleton Wall Clock (36\")", category: "Décor", price: 65000, unit: "piece", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=300&h=300&fit=crop", description: "Precision Swiss movement skeleton clock with exposed gears and brushed rose-gold finish.", inStock: true },
  { id: "m23", name: "Italian Leather Chesterfield Sofa (3-Seater)", category: "Furniture", price: 285000, unit: "piece", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop", description: "Hand-tufted full-grain Italian leather Chesterfield sofa with solid walnut legs and brass nailhead trim.", inStock: true },
  { id: "m24", name: "Solid Walnut Dining Table (8-Seater)", category: "Furniture", price: 195000, unit: "piece", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&h=300&fit=crop", description: "Live-edge solid American walnut dining table with hand-forged wrought iron base. Seats 8.", inStock: true },
  { id: "m25", name: "King-Size Teak Poster Bed with Canopy", category: "Furniture", price: 165000, unit: "piece", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=300&h=300&fit=crop", description: "Handcrafted teak four-poster bed with intricate carvings and sheer silk canopy drapes.", inStock: true },
  { id: "m26", name: "Designer Marble-Top Console Table", category: "Furniture", price: 78000, unit: "piece", image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=300&h=300&fit=crop", description: "Carrara marble top with brushed gold stainless steel geometric base. Ideal for entryways.", inStock: true },
  { id: "m27", name: "Velvet Wingback Accent Chair (Pair)", category: "Furniture", price: 92000, unit: "pair", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop", description: "Luxurious emerald velvet wingback chairs with solid oak frame and gold-tipped legs.", inStock: true },
  { id: "m28", name: "Rosewood Bookshelf with Glass Doors", category: "Furniture", price: 55000, unit: "piece", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&h=300&fit=crop", description: "Solid rosewood bookshelf with tempered glass doors, adjustable shelves, and brass hardware.", inStock: true },
];

// ---- PROJECTS ----
export type ProjectStyle = "Modern" | "Traditional" | "Minimalist" | "Contemporary" | "Rustic";

export interface Project {
  id: string;
  title: string;
  style: ProjectStyle;
  architect: string;
  designer: string;
  budget: string;
  area: string;
  description: string;
  images: string[];
  blueprintImage: string;
}

export const projects: Project[] = [
  {
    id: "p1", title: "Sunrise Villa", style: "Modern", architect: "Blueprint Masters", designer: "Elegance Interiors", budget: "₹85 Lakhs", area: "2400 sq ft",
    description: "A stunning modern villa with open floor plan, floor-to-ceiling windows, and a rooftop garden.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1616137466211-f736a1f8f5b4?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
    ],
    blueprintImage: "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=800&h=600&fit=crop"
  },
  {
    id: "p2", title: "Heritage Haveli", style: "Traditional", architect: "Urban Visions", designer: "Cozy Nest Designs", budget: "₹1.2 Crore", area: "3200 sq ft",
    description: "Traditional Indian architectural elements blended with modern amenities.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop"
    ],
    blueprintImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop"
  },
  {
    id: "p3", title: "Zen Retreat", style: "Minimalist", architect: "Blueprint Masters", designer: "Elegance Interiors", budget: "₹65 Lakhs", area: "1800 sq ft",
    description: "A minimalist home focused on clean lines, natural light, and tranquil living spaces.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&h=400&fit=crop"
    ],
    blueprintImage: "https://images.unsplash.com/photo-1545510254-40a0e33f7e80?w=800&h=600&fit=crop"
  },
  {
    id: "p4", title: "Urban Loft", style: "Contemporary", architect: "Urban Visions", designer: "Cozy Nest Designs", budget: "₹45 Lakhs", area: "1200 sq ft",
    description: "Industrial-chic loft apartment with exposed brick and open concept living.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-c7f34b5063c7?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=600&h=400&fit=crop"
    ],
    blueprintImage: "https://images.unsplash.com/photo-1580910051074-3eb694886f6b?w=800&h=600&fit=crop"
  },
  {
    id: "p5", title: "Farmhouse Bliss", style: "Rustic", architect: "Blueprint Masters", designer: "Elegance Interiors", budget: "₹95 Lakhs", area: "2800 sq ft",
    description: "A rustic farmhouse with reclaimed wood, stone accents, and wrap-around porch.",
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600&h=400&fit=crop"
    ],
    blueprintImage: "https://images.unsplash.com/photo-1536895058696-a69b1c7ba34f?w=800&h=600&fit=crop"
  },
];

// ---- BLUEPRINTS ----
export interface Blueprint {
  id: string;
  title: string;
  type: "1BHK" | "2BHK" | "3BHK" | "Villa" | "Duplex";
  area: string;
  image: string;
}

export const blueprints: Blueprint[] = [
  { id: "b1", title: "Compact 1BHK Layout", type: "1BHK", area: "550 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b2", title: "Standard 2BHK Plan", type: "2BHK", area: "950 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b3", title: "Spacious 2BHK with Balcony", type: "2BHK", area: "1100 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b4", title: "Premium 3BHK Layout", type: "3BHK", area: "1600 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b5", title: "Luxury 3BHK with Study", type: "3BHK", area: "1850 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b6", title: "Modern Villa Plan", type: "Villa", area: "3000 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { id: "b7", title: "Duplex with Garden", type: "Duplex", area: "2200 sq ft", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
];

// ---- WORK PROGRESS (Demo) ----
export interface ProjectPhase {
  name: string;
  status: "Completed" | "In Progress" | "Not Started";
  percentage: number;
  image?: string;
}

export const workProgress: ProjectPhase[] = [
  { name: "Foundation", status: "Completed", percentage: 100, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop" },
  { name: "Structure", status: "Completed", percentage: 100, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop" },
  { name: "Electrical", status: "In Progress", percentage: 60, image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop" },
  { name: "Plumbing", status: "In Progress", percentage: 40 },
  { name: "Interiors", status: "Not Started", percentage: 0 },
  { name: "Finishing", status: "Not Started", percentage: 0 },
];

// ---- TESTIMONIALS ----
export interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  { name: "Rajesh Kumar", role: "Homeowner, Bangalore", text: "HomeForge made our dream home a reality. The agency directory helped us find the perfect architect, and the budget planner kept us on track.", avatar: "RK" },
  { name: "Priya Sharma", role: "First-time Builder, Mumbai", text: "Being able to track work progress online gave us peace of mind. We could see exactly what was happening at every stage.", avatar: "PS" },
  { name: "Amit Patel", role: "Villa Owner, Pune", text: "The materials marketplace saved us so much time and money. Everything we needed was in one place with transparent pricing.", avatar: "AP" },
];
