import { useEffect, useMemo, useState } from "react";
import { ImageIcon, Loader2, X } from "lucide-react";
import {
  mapApiSubcategoryToSite,
  type SiteCategory,
  type SiteSubcategory,
} from "@/data/businesses";
import { fetchSubcategoriesByCategory } from "@/services/api";

export function CategorySubcategoryDialog({
  category,
  open,
  onClose,
  onChooseSubcategory,
}: {
  category: SiteCategory | null;
  open: boolean;
  onClose: () => void;
  onChooseSubcategory: (subcategory: SiteSubcategory) => void;
}) {
  const [subcategories, setSubcategories] = useState<SiteSubcategory[]>([]);
  const [loading, setLoading] = useState(false);
  const placeholderCards = Array.from({ length: 5 });

  useEffect(() => {
    if (!open || !category) {
      setSubcategories([]);
      setLoading(false);
      return;
    }

    const currentCategory = category;
    let active = true;

    async function loadSubcategories() {
      try {
        setLoading(true);
        const response = await fetchSubcategoriesByCategory(currentCategory.id);
        if (!active) {
          return;
        }

        const mapped = response.data.map(mapApiSubcategoryToSite);
        setSubcategories(mapped);
      } catch (_error) {
        if (active) {
          setSubcategories([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSubcategories();

    return () => {
      active = false;
    };
  }, [category, open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, open]);

  const categoryName = useMemo(() => {
    if (!category) {
      return "";
    }

    return category.displayName || category.name;
  }, [category]);

  if (!open || !category) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#0f172a73] p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="flex min-h-full w-full items-start justify-center md:items-center">
        <div
          className="flex w-full max-w-[90rem] max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-[2rem] border border-[#dfe6f3] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.18)]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="shrink-0 flex items-start justify-between gap-4 px-6 pt-8 md:px-10">
            <div>
              <h3 className="text-3xl font-extrabold tracking-tight text-[#13275b] md:text-[3rem]">
                {categoryName} Sub Categories
              </h3>
              <p className="mt-2 text-base text-[#677799]">
                Choose a suitable sub category under {categoryName}.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#d9e2f0] bg-white text-[#13275b] transition hover:bg-[#f8fbff]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-6 md:px-10">
            {loading ? (
              <div className="grid min-h-48 place-items-center rounded-[1.75rem] border border-dashed border-[#dfe6f3] bg-[#fafbfd]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#607093]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading subcategories...
                </div>
              </div>
            ) : subcategories.length === 0 ? (
              <div>
                <p className="mb-5 text-sm text-[#6d7c9f]">
                  No subcategories added yet for {categoryName}. Add them from admin and they will
                  appear here automatically.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {placeholderCards.map((_, index) => (
                    <div
                      key={`subcategory-placeholder-${index}`}
                      className="flex min-h-[11rem] flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#dbe4f1] bg-[#fbfcff] px-5 py-6 text-center opacity-75"
                    >
                      <div className="grid h-20 w-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-[#f6f0ff] to-[#eef4ff] text-[#a4afc7]">
                        <ImageIcon className="h-9 w-9" />
                      </div>
                      <p className="mt-6 text-sm font-semibold text-[#8a96b5]">
                        Awaiting subcategory
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {subcategories.map((subcategory) => (
                  <button
                    key={`${subcategory.id}-${subcategory.slug}`}
                    type="button"
                    onClick={() => onChooseSubcategory(subcategory)}
                    className="group flex min-h-[11rem] flex-col items-center justify-center rounded-[2rem] border border-[#dbe4f1] bg-[#fdfefe] px-5 py-6 text-center shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#f1b57a] hover:shadow-[0_18px_32px_rgba(15,23,42,0.1)]"
                  >
                    <div className="grid h-20 w-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-[#ffe3d8] to-[#fff0df] text-[#ff295f] shadow-sm">
                      {subcategory.image ? (
                        <img
                          src={subcategory.image}
                          alt={subcategory.name}
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                      ) : (
                        <ImageIcon className="h-9 w-9" />
                      )}
                    </div>
                    <p className="mt-6 text-[1.15rem] font-semibold text-[#0f2458]">
                      {subcategory.name}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
