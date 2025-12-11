import Layout from "@/components/layout/Layout";
import PackageCard from "@/components/ui/PackageCard";
import { packages } from "@/lib/mockData";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Packages() {
  const [location] = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");

  // Extract category from URL query param
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const cat = searchParams.get("cat");
    if (cat) {
      // Capitalize first letter to match mock data convention (optional, if needed)
      const formattedCat = cat.charAt(0).toUpperCase() + cat.slice(1);
      
      // Handle multi-word categories if query is simple (e.g. "desa" -> "Desa Wisata")
      if (cat === "desa") setActiveCategory("Desa Wisata");
      else if (cat === "candi") setActiveCategory("Candi");
      else if (cat === "alam") setActiveCategory("Alam");
      else if (cat === "gunung") setActiveCategory("Gunung");
      else if (cat === "pantai") setActiveCategory("Pantai");
      else setActiveCategory("All"); // Default or exact match if you prefer
    } else {
      setActiveCategory("All");
    }
  }, [location]); // Re-run when URL changes

  const filteredPackages = activeCategory === "All"
    ? packages
    : packages.filter(p => p.category === activeCategory);

  const categories = ["All", "Alam", "Gunung", "Pantai", "Desa Wisata", "Candi"];

  return (
    <Layout>
      <div className="bg-primary/5 py-20">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-display font-bold mb-4">
            {activeCategory === "All" ? "All Tour Packages" : `${activeCategory} Packages`}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our carefully curated selection of travel packages designed to give you the best experience of Indonesia.
          </p>
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => {
                    // Update URL without reload to be cleaner, or just set state
                    const newUrl = cat === "All" ? "/packages" : `/packages?cat=${cat.toLowerCase().split(' ')[0]}`;
                    window.history.pushState({}, "", newUrl);
                    setActiveCategory(cat);
                }}
                className={cn(
                  "rounded-full",
                  activeCategory === cat ? "bg-primary text-white" : "bg-white hover:bg-muted"
                )}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="container px-4 mx-auto py-20">
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No packages found for this category yet.</p>
            <Button 
                variant="link" 
                onClick={() => {
                    window.history.pushState({}, "", "/packages");
                    setActiveCategory("All");
                }}
            >
                View all packages
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
