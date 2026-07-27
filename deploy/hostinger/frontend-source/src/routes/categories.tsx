import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { CategorySubcategoryDialog } from "@/components/site/CategorySubcategoryDialog";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import type { SiteCategory, SiteSubcategory } from "@/data/businesses";

export function CategoriesPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<SiteCategory | null>(null);

  const handleCategoryClick = (category: SiteCategory) => {
    setSelectedCategory(category);
  };

  const handleSubcategoryClick = (subcategory: SiteSubcategory) => {
    if (!selectedCategory) {
      return;
    }

    const params = new URLSearchParams({
      category: selectedCategory.slug,
      subcategory: subcategory.slug,
    });

    navigate(`/listings?${params.toString()}`);
    setSelectedCategory(null);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 pt-6 md:pt-10 pb-12 md:pb-20">
      <CategorySubcategoryDialog
        category={selectedCategory}
        open={Boolean(selectedCategory)}
        onClose={() => setSelectedCategory(null)}
        onChooseSubcategory={handleSubcategoryClick}
      />

      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Explore
        </span>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold">All Categories</h1>
        <p className="mt-3 text-muted-foreground">
          Browse businesses by category to find exactly what you need.
        </p>
      </div>

      <div className="mt-12">
        <CategoryGrid onCategoryClick={handleCategoryClick} showYashaswiniMartCard />
      </div>
    </section>
  );
}
