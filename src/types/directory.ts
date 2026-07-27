export type StatusType = "active" | "inactive";

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
  featured: boolean;
  status: StatusType;
  yashaswini?: boolean | null;
  createdAt: string;
  updatedAt: string;
}

export interface Subcategory {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
  status: StatusType;
  createdAt: string;
  updatedAt: string;
  category?: Pick<Category, "id" | "name" | "slug" | "status" | "yashaswini">;
}

export interface BusinessGallery {
  id: number;
  businessId: number;
  image: string;
  createdAt?: string;
}

export interface Business {
  id: number;
  categoryId: number;
  subcategoryId: number;
  businessName: string;
  slug: string;
  price?: string | null;
  priceLabel?: string | null;
  productCode?: string | null;
  logo: string | null;
  banner: string | null;
  mobile: string;
  whatsapp: string | null;
  email: string | null;
  website: string | null;
  address: string;
  area: string | null;
  city: string;
  state: string;
  pincode: string | null;
  mapLink: string | null;
  latitude: string | null;
  longitude: string | null;
  description: string | null;
  services: string[];
  openingTime: string | null;
  closingTime: string | null;
  featured: boolean;
  trending: boolean;
  verified: boolean;
  status: StatusType;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: string;
  updatedAt: string;
  category?: Pick<Category, "id" | "name" | "slug" | "status" | "yashaswini">;
  subcategory?: Pick<Subcategory, "id" | "name" | "slug" | "status" | "categoryId">;
  gallery?: BusinessGallery[];
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

export interface ApiSingleResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface DashboardStats {
  cards: {
    totalCategories: number;
    totalSubcategories: number;
    totalBusinesses: number;
    featuredBusinesses: number;
    verifiedBusinesses: number;
    activeListings: number;
  };
  monthlyBusinesses: Array<{
    key: string;
    label: string;
    count: number;
  }>;
  recentBusinesses: Business[];
}

export interface HeroSettings {
  heroBannerPrimary: string | null;
  heroBannerSecondary: string | null;
  heroPrimaryBadge: string | null;
  heroPrimaryHeadingTop: string | null;
  heroPrimaryHeadingBottom: string | null;
  heroPrimaryDescription: string | null;
  heroPrimaryPoints: string | null;
  heroSecondaryBadge: string | null;
  heroSecondaryHeadingTop: string | null;
  heroSecondaryHeadingBottom: string | null;
  heroSecondaryDescription: string | null;
  heroSecondaryPoints: string | null;
  heroInfoEyebrow: string | null;
  heroInfoTitle: string | null;
  heroInfoDescription: string | null;
  heroInfoHighlights: string | null;
}

export interface SiteMetric {
  value: string;
  label: string;
  icon: string;
}

export interface SiteFeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface SiteTestimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface SiteActionLink {
  label: string;
  href: string;
}

export interface HomeContentSettings {
  cityOptions: string[];
  trendingSearches: string[];
  stats: SiteMetric[];
  features: SiteFeatureItem[];
  testimonials: SiteTestimonial[];
  categorySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
  };
  yashaswiniSection: {
    title: string;
    buttonLabel: string;
  };
  trendingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
  };
  featuresSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
  };
  radioSection: {
    badge: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonUrl: string;
  };
}

export interface AboutContentSettings {
  badge: string;
  title: string;
  description: string;
  cards: SiteFeatureItem[];
  cta: SiteActionLink;
}

export interface ContactInfoItem {
  icon: string;
  title: string;
  description: string;
}

export interface ContactContentSettings {
  badge: string;
  title: string;
  description: string;
  infoCards: ContactInfoItem[];
  categorySuggestions: string[];
}

export interface PostBusinessContentSettings {
  badge: string;
  title: string;
  description: string;
  benefits: string[];
  formTitle: string;
  submitLabel: string;
}

export interface SiteContentSettings {
  homeContent: HomeContentSettings | null;
  aboutContent: AboutContentSettings | null;
  contactContent: ContactContentSettings | null;
  postBusinessContent: PostBusinessContentSettings | null;
}
