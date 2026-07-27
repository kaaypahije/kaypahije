import type {
  ApiListResponse,
  ApiSingleResponse,
  AboutContentSettings,
  Business,
  Category,
  ContactContentSettings,
  DashboardStats,
  HeroSettings,
  HomeContentSettings,
  PostBusinessContentSettings,
  SiteContentSettings,
  Subcategory,
} from "@/types/directory";
import { request } from "./http";

interface AuthPayload {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      name: string;
      email: string;
      role: string;
    };
  };
}

export function loginAdmin(payload: { email: string; password: string }) {
  return request<AuthPayload>("/api/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function registerAdmin(payload: { name: string; email: string; password: string }) {
  return request<AuthPayload>("/api/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function fetchAuthUser(token: string) {
  return request<{ success: boolean; data: AuthPayload["data"]["user"] }>("/api/auth/me", {
    token,
  });
}

export function fetchDashboardStats(token: string) {
  return request<{ success: boolean; data: DashboardStats }>("/api/dashboard/stats", { token });
}

export function importFrontendDirectoryData(token: string) {
  return request<{
    success: boolean;
    message: string;
    data: {
      categories: { created: string[]; updated: string[]; skipped: string[] };
      subcategories: { created: string[]; updated: string[]; skipped: string[] };
      businesses: { created: string[]; updated: string[]; skipped: string[] };
      totals: {
        categories: number;
        subcategories: number;
        businesses: number;
      };
    };
  }>("/api/dashboard/import-frontend-directory", {
    method: "POST",
    token,
  });
}

export function fetchHeroSettings() {
  return request<{ success: boolean; data: HeroSettings }>("/api/site-settings/hero");
}

export function updateHeroSettings(token: string, formData: FormData) {
  return request<{ success: boolean; message: string; data: HeroSettings }>(
    "/api/site-settings/hero",
    {
      method: "PUT",
      body: formData,
      token,
      isFormData: true,
    },
  );
}

export function fetchSiteContent() {
  return request<{ success: boolean; data: SiteContentSettings }>("/api/site-settings/content");
}

export function updateSiteContent(
  token: string,
  payload: Partial<{
    homeContent: HomeContentSettings;
    aboutContent: AboutContentSettings;
    contactContent: ContactContentSettings;
    postBusinessContent: PostBusinessContentSettings;
  }>,
) {
  return request<{ success: boolean; message: string; data: SiteContentSettings }>(
    "/api/site-settings/content",
    {
      method: "PUT",
      body: payload,
      token,
    },
  );
}

export function importFrontendContent(token: string) {
  return request<{
    success: boolean;
    message: string;
    data: {
      imported: string[];
      skipped: string[];
      settings: SiteContentSettings;
    };
  }>("/api/site-settings/import-frontend-content", {
    method: "POST",
    token,
  });
}

export interface ListQuery {
  page?: number;
  limit?: number;
  q?: string;
  search?: string;
  status?: string;
  featured?: string;
  trending?: string;
  yashaswini?: string | boolean;
  categoryId?: number;
  subcategoryId?: number;
  city?: string;
  verified?: string;
  minPrice?: number | string;
  maxPrice?: number | string;
}

function buildQuery(query: ListQuery = {}) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }
    params.set(key, String(value));
  });
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

export function fetchCategories(query: ListQuery = {}) {
  return request<ApiListResponse<Category>>(`/api/categories${buildQuery(query)}`);
}

export function createCategory(token: string, formData: FormData) {
  return request<ApiSingleResponse<Category>>("/api/categories", {
    method: "POST",
    body: formData,
    token,
    isFormData: true,
  });
}

export function updateCategory(token: string, id: number, formData: FormData) {
  return request<ApiSingleResponse<Category>>(`/api/categories/${id}`, {
    method: "PUT",
    body: formData,
    token,
    isFormData: true,
  });
}

export function deleteCategory(token: string, id: number) {
  return request<{ success: boolean; message: string }>(`/api/categories/${id}`, {
    method: "DELETE",
    token,
  });
}

export function syncYashaswiniCategories(token: string) {
  return request<{
    success: boolean;
    message: string;
    data: { created: string[]; skipped: string[] };
  }>("/api/categories/sync-yashaswini", {
    method: "POST",
    token,
  });
}

export function fetchSubcategories(query: ListQuery = {}) {
  return request<ApiListResponse<Subcategory>>(`/api/subcategories${buildQuery(query)}`);
}

export function fetchSubcategoriesByCategory(categoryId: number) {
  return request<{ success: boolean; data: Subcategory[] }>(
    `/api/subcategories/category/${categoryId}`,
  );
}

export function createSubcategory(token: string, formData: FormData) {
  return request<ApiSingleResponse<Subcategory>>("/api/subcategories", {
    method: "POST",
    body: formData,
    token,
    isFormData: true,
  });
}

export function updateSubcategory(token: string, id: number, formData: FormData) {
  return request<ApiSingleResponse<Subcategory>>(`/api/subcategories/${id}`, {
    method: "PUT",
    body: formData,
    token,
    isFormData: true,
  });
}

export function deleteSubcategory(token: string, id: number) {
  return request<{ success: boolean; message: string }>(`/api/subcategories/${id}`, {
    method: "DELETE",
    token,
  });
}

export function fetchBusinesses(query: ListQuery = {}) {
  return request<ApiListResponse<Business>>(`/api/businesses${buildQuery(query)}`);
}

export function fetchBusinessById(id: number | string) {
  return request<ApiSingleResponse<Business>>(`/api/businesses/${id}`);
}

export function fetchBusinessesByCategory(categoryId: number, limit = 24) {
  return request<ApiListResponse<Business>>(
    `/api/businesses/category/${categoryId}${buildQuery({ limit })}`,
  );
}

export function fetchBusinessesBySubcategory(subcategoryId: number, limit = 24) {
  return request<ApiListResponse<Business>>(
    `/api/businesses/subcategory/${subcategoryId}${buildQuery({ limit })}`,
  );
}

export function fetchFeaturedBusinesses(limit = 20, yashaswini: boolean = false) {
  return request<{ success: boolean; data: Business[] }>(
    `/api/businesses/featured${buildQuery({ limit, yashaswini })}`,
  );
}

export function fetchTrendingBusinesses(limit = 20, yashaswini: boolean = false) {
  return fetchBusinesses({
    page: 1,
    limit,
    status: "active",
    trending: "true",
    yashaswini,
  });
}

export function fetchVerifiedBusinesses(limit = 20) {
  return request<{ success: boolean; data: Business[] }>(
    `/api/businesses/verified${buildQuery({ limit })}`,
  );
}

export function searchBusinesses(q: string, limit = 20) {
  return request<{ success: boolean; data: Business[] }>(
    `/api/businesses/search${buildQuery({ q, limit })}`,
  );
}

export function createBusiness(token: string, formData: FormData) {
  return request<ApiSingleResponse<Business>>("/api/businesses", {
    method: "POST",
    body: formData,
    token,
    isFormData: true,
  });
}

export function updateBusiness(token: string, id: number, formData: FormData) {
  return request<ApiSingleResponse<Business>>(`/api/businesses/${id}`, {
    method: "PUT",
    body: formData,
    token,
    isFormData: true,
  });
}

export function deleteBusiness(token: string, id: number) {
  return request<{ success: boolean; message: string }>(`/api/businesses/${id}`, {
    method: "DELETE",
    token,
  });
}
