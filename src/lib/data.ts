import {
  DEFAULT_BUSINESS_SETTINGS,
  DEFAULT_CATEGORIES,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PRODUCTS,
  type OwnerProfileData,
} from "./constants";
import { connectDB, isMongoConfigured } from "./db";
import { BusinessSettings } from "@/models/BusinessSettings";
import { Category } from "@/models/Category";
import { GalleryItem } from "@/models/Gallery";
import { Product } from "@/models/Product";

export interface BusinessSettingsDTO {
  businessName: string;
  shortTagline: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  businessHours: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  gstNumber: string;
  panNumber: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
  ownerProfiles: OwnerProfileData[];
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    ogImage: string;
  };
  source: "database" | "default";
}

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  highlights: string[];
  whatsappMessage: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
  images: string[];
  featured: boolean;
  isActive: boolean;
  isIllustrative: boolean;
}

export interface GalleryItemDTO {
  id: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  description: string;
  isSample: boolean;
}

/* ---------------- Fast In-Memory Store Cache ---------------- */
interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CACHE_TTL_MS = 60_000; // 60 seconds; invalidated immediately on admin writes

declare global {
  var _sisDataCache: Map<string, CacheEntry<unknown>> | undefined;
  var _sisInFlight: Map<string, Promise<unknown>> | undefined;
}

const dataCache = global._sisDataCache ?? new Map<string, CacheEntry<unknown>>();
const inFlight = global._sisInFlight ?? new Map<string, Promise<unknown>>();
global._sisDataCache = dataCache;
global._sisInFlight = inFlight;

function readCache<T>(key: string): T | null {
  const entry = dataCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    dataCache.delete(key);
    return null;
  }
  return entry.value as T;
}

function writeCache<T>(key: string, value: T, ttlMs = CACHE_TTL_MS): T {
  dataCache.set(key, { value, expiresAt: Date.now() + ttlMs });
  return value;
}

async function getOrLoad<T>(key: string, loader: () => Promise<T>): Promise<T> {
  const hit = readCache<T>(key);
  if (hit !== null) return hit;

  const existing = inFlight.get(key);
  if (existing) return existing as Promise<T>;

  const promise = loader().finally(() => {
    inFlight.delete(key);
  });
  inFlight.set(key, promise);
  return promise;
}

/**
 * Clears cached public catalog/settings immediately after any Admin mutation
 * so updates appear right away while regular page navigation stays sub-millisecond.
 */
export function invalidateStoreCache(): void {
  dataCache.clear();
  inFlight.clear();
}

export async function getBusinessSettings(): Promise<BusinessSettingsDTO> {
  const cacheKey = "settings:primary";
  return getOrLoad(cacheKey, async () => {

  if (!isMongoConfigured()) {
    return writeCache(cacheKey, { ...DEFAULT_BUSINESS_SETTINGS, source: "default" });
  }
  try {
    await connectDB();
    const doc = await BusinessSettings.findOne({ singletonKey: "primary" }).lean();
    if (!doc) {
      return writeCache(cacheKey, { ...DEFAULT_BUSINESS_SETTINGS, source: "default" });
    }
    return writeCache(cacheKey, {
      businessName: doc.businessName,
      shortTagline: doc.shortTagline,
      address: doc.address,
      city: doc.city,
      state: doc.state,
      postalCode: doc.postalCode || "",
      country: doc.country || "India",
      phonePrimary: doc.phonePrimary || "",
      phoneSecondary: doc.phoneSecondary || "",
      whatsappNumber: doc.whatsappNumber,
      email: doc.email || "",
      businessHours: doc.businessHours || "",
      googleMapsEmbedUrl: doc.googleMapsEmbedUrl || "",
      googleMapsDirectionsUrl: doc.googleMapsDirectionsUrl || "",
      gstNumber: doc.gstNumber || "",
      panNumber: doc.panNumber || "",
      socialLinks: {
        facebook: doc.socialLinks?.facebook || "",
        instagram: doc.socialLinks?.instagram || "",
        youtube: doc.socialLinks?.youtube || "",
      },
      ownerProfiles: (doc.ownerProfiles || []).map((o) => ({
        id: o.id,
        name: o.name,
        designation: o.designation,
        bio: o.bio || "",
        photoUrl: o.photoUrl || "",
        isPlaceholder: Boolean(o.isPlaceholder),
        phone: o.phone || "",
        email: o.email || "",
      })),
      seo: {
        defaultTitle: doc.seo?.defaultTitle || DEFAULT_BUSINESS_SETTINGS.seo.defaultTitle,
        defaultDescription:
          doc.seo?.defaultDescription || DEFAULT_BUSINESS_SETTINGS.seo.defaultDescription,
        keywords: doc.seo?.keywords || DEFAULT_BUSINESS_SETTINGS.seo.keywords,
        ogImage: doc.seo?.ogImage || DEFAULT_BUSINESS_SETTINGS.seo.ogImage,
      },
      source: "database",
    });
  } catch {
    return writeCache(cacheKey, { ...DEFAULT_BUSINESS_SETTINGS, source: "default" }, 15_000);
  }
  });
}

export async function getCategories(includeInactive = false): Promise<CategoryDTO[]> {
  const cacheKey = `categories:${includeInactive ? "all" : "active"}`;
  return getOrLoad(cacheKey, async () => {

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const filter = includeInactive ? {} : { isActive: true };
      const docs = await Category.find(filter).sort({ sortOrder: 1, name: 1 }).lean();
      if (docs.length > 0) {
        const mapped = docs.map((d) => ({
          id: d._id.toString(),
          name: d.name,
          slug: d.slug,
          shortDescription: d.shortDescription,
          description: d.description,
          image: d.image,
          highlights: d.highlights || [],
          whatsappMessage: d.whatsappMessage,
          sortOrder: d.sortOrder,
          isActive: d.isActive,
        }));
        if (!includeInactive && !mapped.some((c) => c.slug === "civil-work")) {
          const civilDefault = DEFAULT_CATEGORIES.find((c) => c.slug === "civil-work");
          if (civilDefault) {
            mapped.push({ id: `default-${civilDefault.slug}`, ...civilDefault });
          }
        }
        return writeCache(cacheKey, mapped);
      }
    } catch {
      // Fallback below keeps storefront resilient during transient DB outages
    }
  }
  return writeCache(
    cacheKey,
    DEFAULT_CATEGORIES.filter((c) => includeInactive || c.isActive).map((c) => ({
      id: `default-${c.slug}`,
      ...c,
    })),
    15_000
  );
  });
}

export async function getCategoryBySlug(slug: string): Promise<CategoryDTO | null> {
  const categories = await getCategories(false);
  const found = categories.find((c) => c.slug === slug);
  if (found) return found;

  const defaultCat = DEFAULT_CATEGORIES.find((c) => c.slug === slug && c.isActive);
  if (defaultCat) {
    return {
      id: `default-${defaultCat.slug}`,
      ...defaultCat,
    };
  }
  return null;
}

export async function getProducts(options?: {
  categorySlug?: string;
  featuredOnly?: boolean;
  includeInactive?: boolean;
}): Promise<ProductDTO[]> {
  const { categorySlug, featuredOnly, includeInactive = false } = options ?? {};
  const cacheKey = `products:${categorySlug || "all"}:${featuredOnly ? "feat" : "all"}:${includeInactive ? "all" : "active"}`;
  const cached = readCache<ProductDTO[]>(cacheKey);
  if (cached) return cached;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const query: Record<string, unknown> = {};
      if (!includeInactive) query.isActive = true;
      if (categorySlug) query.categorySlug = categorySlug;
      if (featuredOnly) query.featured = true;

      const docs = await Product.find(query).sort({ featured: -1, createdAt: -1 }).lean();
      if (docs.length > 0 || includeInactive) {
        return writeCache(
          cacheKey,
          docs.map((d) => ({
            id: d._id.toString(),
            name: d.name,
            slug: d.slug,
            categorySlug: d.categorySlug,
            categoryName: d.categoryName,
            shortDescription: d.shortDescription,
            description: d.description,
            specifications: (d.specifications || []).map((s) => ({
              label: s.label,
              value: s.value,
            })),
            images: d.images || [],
            featured: d.featured,
            isActive: d.isActive,
            isIllustrative: Boolean(d.isIllustrative),
          }))
        );
      }
    } catch {
      // Fallback below
    }
  }

  return writeCache(
    cacheKey,
    DEFAULT_PRODUCTS.filter((p) => {
      if (!includeInactive && !p.isActive) return false;
      if (categorySlug && p.categorySlug !== categorySlug) return false;
      if (featuredOnly && !p.featured) return false;
      return true;
    }).map((p) => ({
      id: `default-${p.slug}`,
      ...p,
    })),
    15_000
  );
}

export async function getProductBySlug(
  categorySlug: string,
  productSlug: string
): Promise<ProductDTO | null> {
  const products = await getProducts({ categorySlug });
  const found = products.find((p) => p.slug === productSlug);
  if (found) return found;

  const fallback = DEFAULT_PRODUCTS.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug && p.isActive
  );
  if (fallback) {
    return { id: `default-${fallback.slug}`, ...fallback };
  }
  return null;
}

export async function getGalleryItems(categorySlug?: string): Promise<GalleryItemDTO[]> {
  const cacheKey = `gallery:${categorySlug || "all"}`;
  const cached = readCache<GalleryItemDTO[]>(cacheKey);
  if (cached) return cached;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const query: Record<string, unknown> = {};
      if (categorySlug && categorySlug !== "all") {
        query.categorySlug = categorySlug;
      }
      const docs = await GalleryItem.find(query).sort({ createdAt: -1 }).lean();
      if (docs.length > 0) {
        const mapped = docs.map((d) => ({
          id: d._id.toString(),
          title: d.title,
          categorySlug: d.categorySlug,
          categoryName: d.categoryName,
          image: d.image,
          description: d.description || "",
          isSample: Boolean(d.isSample),
        }));
        // Ensure all 12 Civil Work subcategory visuals appear on /gallery even before re-syncing MongoDB
        if (!categorySlug || categorySlug === "all" || categorySlug === "civil-work") {
          const existingImages = new Set(mapped.map((m) => m.image));
          const missingCivil = DEFAULT_GALLERY_ITEMS.filter(
            (g) => g.categorySlug === "civil-work" && !existingImages.has(g.image)
          ).map((g, idx) => ({
            id: `default-civil-gallery-${idx + 1}`,
            ...g,
          }));
          return writeCache(cacheKey, [...mapped, ...missingCivil]);
        }
        return writeCache(cacheKey, mapped);
      }
    } catch {
      // Fallback below
    }
  }

  return writeCache(
    cacheKey,
    DEFAULT_GALLERY_ITEMS.filter(
      (g) => !categorySlug || categorySlug === "all" || g.categorySlug === categorySlug
    ).map((g, idx) => ({
      id: `default-gallery-${idx + 1}`,
      ...g,
    })),
    15_000
  );
}
