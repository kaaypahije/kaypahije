import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mergeSiteContent } from "@/data/siteContent";
import { getCategoryDisplayName, sortByPreferredCategoryOrder } from "@/data/businesses";
import { fetchCategories, fetchSiteContent } from "@/services/api";

const iconMap = {
  Phone,
  Mail,
  MapPin,
} as const;

export function ContactPage() {
  const [content, setContent] = useState(() => mergeSiteContent(null).contactContent);
  const [categoryOptions, setCategoryOptions] = useState<string[]>(
    () => mergeSiteContent(null).contactContent.categorySuggestions,
  );

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const [siteContentResponse, categoryResponse] = await Promise.all([
          fetchSiteContent(),
          fetchCategories({ page: 1, limit: 200, status: "active" }),
        ]);

        if (!active) {
          return;
        }

        const merged = mergeSiteContent(siteContentResponse.data).contactContent;
        setContent(merged);

        const categoryNames = sortByPreferredCategoryOrder(
          categoryResponse.data,
          (category) => category.name,
        ).map((category) => category.name);
        setCategoryOptions(categoryNames.length > 0 ? categoryNames : merged.categorySuggestions);
      } catch (_error) {
        if (active) {
          const merged = mergeSiteContent(null).contactContent;
          setContent(merged);
          setCategoryOptions(merged.categorySuggestions);
        }
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, []);

  const inputClassName =
    "w-full rounded-xl border border-transparent bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/90 focus:outline-none focus:ring-2 focus:ring-accent/70";

  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          {content.badge}
        </span>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold">{content.title}</h1>
        <p className="mt-3 text-muted-foreground">{content.description}</p>
      </div>
      <div className="mt-8 grid lg:grid-cols-[1fr_1.05fr] gap-5">
        <div className="space-y-3">
          {content.infoCards.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || MapPin;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-card border border-border p-3.5 flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-lg bg-gradient-accent grid place-items-center text-accent-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {item.title}
                  </p>
                  <p className="text-lg font-semibold">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-2xl bg-card border border-border p-4 md:p-5 shadow-soft"
        >
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Your name" className={inputClassName} />
            <input placeholder="Email" className={inputClassName} />
          </div>
          <div className="mt-3 grid sm:grid-cols-2 gap-3">
            <input placeholder="City" className={inputClassName} />
            <input placeholder="Business name" className={inputClassName} />
          </div>
          <input placeholder="Contact" className={`mt-3 ${inputClassName}`} />
          <div className="mt-3">
            <Select>
              <SelectTrigger
                className={`${inputClassName} h-auto border-accent/70 shadow-none focus:ring-2 focus:ring-accent`}
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent side="top" align="start" className="rounded-2xl border-border">
                {categoryOptions.map((category) => (
                  <SelectItem key={category} value={category} className="text-base">
                    {getCategoryDisplayName(category)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <input placeholder="Subject" className={`mt-3 ${inputClassName}`} />
          <textarea
            placeholder="Your message"
            rows={5}
            className={`mt-3 ${inputClassName} min-h-[110px] resize-y`}
          />
          <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-base font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition">
            <Send className="h-4 w-4" /> Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
