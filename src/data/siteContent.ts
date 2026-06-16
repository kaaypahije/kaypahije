import type {
  AboutContentSettings,
  ContactContentSettings,
  HomeContentSettings,
  PostBusinessContentSettings,
  SiteContentSettings,
} from "@/types/directory";

export const defaultHomeContent: HomeContentSettings = {
  trendingSearches: [
    "AC Repair",
    "Birthday Cakes",
    "Dentists",
    "Driving Schools",
    "PG Hostels",
    "Wedding Photographers",
    "Car Wash",
    "Tiffin Services",
  ],
  stats: [
    { value: "35,000", label: "Happy Users", icon: "Users" },
    { value: "1,000+", label: "Total Listings", icon: "BadgeCheck" },
  ],
  features: [
    {
      icon: "BadgeCheck",
      title: "Verified Listings",
      description: "Every business is verified by our team for authenticity.",
    },
    {
      icon: "Zap",
      title: "Lightning Fast Search",
      description: "Find what you need in seconds with smart filters.",
    },
    {
      icon: "Shield",
      title: "Trusted Reviews",
      description: "Real reviews from real customers you can trust.",
    },
    {
      icon: "Heart",
      title: "Made for India",
      description: "Built with Indian local businesses & customers in mind.",
    },
  ],
  testimonials: [
    {
      name: "Priya S.",
      role: "Pune",
      text: "Found the best interior designer in my city within minutes. Loved the experience!",
      rating: 5,
    },
    {
      name: "Rahul M.",
      role: "Mumbai",
      text: "Booked a hospital appointment seamlessly. Verified listings give peace of mind.",
      rating: 5,
    },
    {
      name: "Anita K.",
      role: "Bengaluru",
      text: "As a small business owner, Kay Pahije brought me 3x more leads in a month.",
      rating: 5,
    },
  ],
  categorySection: {
    eyebrow: "Explore",
    title: "Browse by Category",
    subtitle: "Pick a category to open its subcategories, then browse the matching business cards.",
    buttonLabel: "Explore More",
  },
  yashaswiniSection: {
    title: "Yashaswini Mart",
    buttonLabel: "Explore More",
  },
  trendingSection: {
    eyebrow: "Popular near you",
    title: "Trending in Your City",
    subtitle: "What people are searching for right now.",
    buttonLabel: "Explore More",
  },
  featuresSection: {
    eyebrow: "Why Kay Pahije",
    title: "Built for trust. Designed for you.",
    subtitle: "A modern business directory that puts quality, transparency and speed first.",
  },
  testimonialsSection: {
    eyebrow: "Loved by thousands",
    title: "What our users say",
  },
  radioSection: {
    badge: "Live Radio",
    title: "Tune in to Radio Parbhani 90.8 FM",
    description: "Live music, local updates, and community stories from Parbhani.",
    buttonLabel: "Listen Live",
    buttonUrl: "https://liveradios.in/radio-parbhani-90-8.html",
  },
};

export const defaultAboutContent: AboutContentSettings = {
  badge: "About Us",
  title: "We connect India with trusted local businesses.",
  description:
    "Kay Pahije is built on a simple idea: finding the right business should be fast, friendly and fully trustworthy.",
  cards: [
    {
      icon: "Target",
      title: "Our Mission",
      description:
        "Make every local business discoverable and trustworthy for every Indian customer.",
    },
    {
      icon: "Users",
      title: "Our Community",
      description: "10M+ users and 1M+ businesses across 500+ cities trust Kay Pahije every day.",
    },
    {
      icon: "Award",
      title: "Our Promise",
      description: "Verified listings, real reviews, and a beautifully simple search experience.",
    },
    {
      icon: "Sparkles",
      title: "Our Future",
      description: "A complete platform with AI search, payments, lead management and more.",
    },
  ],
  cta: {
    label: "Join as a business",
    href: "/post-business",
  },
};

export const defaultContactContent: ContactContentSettings = {
  badge: "Contact",
  title: "Let's talk.",
  description: "We'd love to hear from you - drop a message and we'll reply within 24 hours.",
  infoCards: [
    { icon: "Phone", title: "Phone", description: "+91 8763900900, +91 9021414114" },
    { icon: "Mail", title: "Email", description: "kaaypahije@gmail.com" },
    { icon: "MapPin", title: "Office", description: "Parbhani, Maharashtra, India" },
  ],
  categorySuggestions: [
    "Hospitals",
    "Restaurants",
    "Hotel - Lodge",
    "Education",
    "Construction services",
    "Vivah Services",
    "Beauty parlour",
    "Home services",
    "Travel & Tourism",
    "Gym & Fitness",
    "Electronics",
    "Fashion",
    "Automobiles",
    "Packers & Movers",
    "Interior Designers",
    "Event Management",
    "Digital Marketing",
  ],
};

export const defaultPostBusinessContent: PostBusinessContentSettings = {
  badge: "Post Business",
  title: "Grow your business with Kay Pahije.",
  description:
    "Reach millions of customers in your city. List for free, get verified, and start receiving leads in days.",
  benefits: [
    "Free basic listing forever",
    "Verified badge & trust signals",
    "Direct calls & WhatsApp leads",
    "Featured placement available",
    "Lead management dashboard",
  ],
  formTitle: "Business Details",
  submitLabel: "Submit for Verification",
};

export const defaultSiteContent: SiteContentSettings = {
  homeContent: defaultHomeContent,
  aboutContent: defaultAboutContent,
  contactContent: defaultContactContent,
  postBusinessContent: defaultPostBusinessContent,
};

export function mergeSiteContent(
  settings: SiteContentSettings | null | undefined,
): Required<SiteContentSettings> {
  return {
    homeContent: {
      ...defaultHomeContent,
      ...(settings?.homeContent || {}),
      categorySection: {
        ...defaultHomeContent.categorySection,
        ...(settings?.homeContent?.categorySection || {}),
      },
      yashaswiniSection: {
        ...defaultHomeContent.yashaswiniSection,
        ...(settings?.homeContent?.yashaswiniSection || {}),
      },
      trendingSection: {
        ...defaultHomeContent.trendingSection,
        ...(settings?.homeContent?.trendingSection || {}),
      },
      featuresSection: {
        ...defaultHomeContent.featuresSection,
        ...(settings?.homeContent?.featuresSection || {}),
      },
      testimonialsSection: {
        ...defaultHomeContent.testimonialsSection,
        ...(settings?.homeContent?.testimonialsSection || {}),
      },
      radioSection: {
        ...defaultHomeContent.radioSection,
        ...(settings?.homeContent?.radioSection || {}),
      },
    },
    aboutContent: {
      ...defaultAboutContent,
      ...(settings?.aboutContent || {}),
      cta: {
        ...defaultAboutContent.cta,
        ...(settings?.aboutContent?.cta || {}),
      },
    },
    contactContent: {
      ...defaultContactContent,
      ...(settings?.contactContent || {}),
    },
    postBusinessContent: {
      ...defaultPostBusinessContent,
      ...(settings?.postBusinessContent || {}),
    },
  };
}
