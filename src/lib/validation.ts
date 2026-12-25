import { z } from "zod";

const phoneRegex = /^[+]?[0-9\s-]{7,18}$/;

export const enquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone or mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150)
    .optional()
    .or(z.literal("")),
  category: z.string().trim().min(2, "Please select a product or service.").max(120),
  message: z
    .string()
    .trim()
    .min(5, "Please share a short message about your requirement.")
    .max(2000),
  website: z.string().max(0).optional(), // honeypot spam field
});

export const quoteRequestSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150)
    .optional()
    .or(z.literal("")),
  category: z.string().trim().min(2, "Please select a product/service category.").max(120),
  description: z
    .string()
    .trim()
    .min(5, "Please describe the products or services you need.")
    .max(2500),
  quantity: z.string().trim().min(1, "Please enter an approximate quantity or scope.").max(120),
  location: z.string().trim().min(2, "Please enter your project or delivery location.").max(160),
  additionalMessage: z.string().trim().max(1500).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // honeypot spam field
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(150),
  password: z.string().min(6, "Password is required.").max(200),
});

export const statusUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "quoted", "closed"]),
  notes: z.string().trim().max(1000).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  shortDescription: z.string().trim().min(5).max(240),
  description: z.string().trim().min(10).max(2500),
  image: z.string().trim().min(1).max(500),
  highlights: z.array(z.string().trim().min(1).max(200)).max(20).default([]),
  whatsappMessage: z.string().trim().min(5).max(500),
  sortOrder: z.number().int().min(0).max(999).default(100),
  isActive: z.boolean().default(true),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  categorySlug: z.string().trim().min(2).max(100),
  categoryName: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(5).max(260),
  description: z.string().trim().min(10).max(3000),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(80),
        value: z.string().trim().min(1).max(200),
      })
    )
    .max(15)
    .default([]),
  images: z.array(z.string().trim().min(1).max(500)).min(1).max(8),
  featured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  isIllustrative: z.boolean().default(false),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2).max(140),
  categorySlug: z.string().trim().min(2).max(100),
  categoryName: z.string().trim().min(2).max(120),
  image: z.string().trim().min(1).max(500),
  description: z.string().trim().max(600).default(""),
  isSample: z.boolean().default(false),
});

export const ownerProfileSchema = z.object({
  id: z.string().trim().min(1).max(40),
  name: z.string().trim().min(1).max(120),
  designation: z.string().trim().min(1).max(140),
  bio: z.string().trim().max(1500),
  photoUrl: z.string().trim().max(500).optional().or(z.literal("")),
  isPlaceholder: z.boolean().default(false),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  email: z.string().trim().max(150).optional().or(z.literal("")),
});

export const businessSettingsSchema = z.object({
  businessName: z.string().trim().min(2).max(120),
  shortTagline: z.string().trim().min(2).max(180),
  address: z.string().trim().min(5).max(400),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  postalCode: z.string().trim().max(20),
  country: z.string().trim().min(2).max(80),
  phonePrimary: z.string().trim().max(30),
  phoneSecondary: z.string().trim().max(30).optional().or(z.literal("")),
  whatsappNumber: z.string().trim().regex(/^[0-9]{10,15}$/, "Use digits only with country code (e.g., 918249424285)."),
  email: z.string().trim().email().max(150).optional().or(z.literal("")),
  businessHours: z.string().trim().max(200),
  googleMapsEmbedUrl: z.string().trim().max(800).optional().or(z.literal("")),
  googleMapsDirectionsUrl: z.string().trim().max(800).optional().or(z.literal("")),
  gstNumber: z.string().trim().max(30).optional().or(z.literal("")),
  panNumber: z.string().trim().max(30).optional().or(z.literal("")),
  socialLinks: z.object({
    facebook: z.string().trim().max(400).optional().or(z.literal("")),
    instagram: z.string().trim().max(400).optional().or(z.literal("")),
    youtube: z.string().trim().max(400).optional().or(z.literal("")),
  }),
  ownerProfiles: z.array(ownerProfileSchema).min(1).max(4),
  seo: z.object({
    defaultTitle: z.string().trim().min(5).max(180),
    defaultDescription: z.string().trim().min(10).max(320),
    keywords: z.array(z.string().trim().min(1).max(80)).max(25),
    ogImage: z.string().trim().max(500),
  }),
});
