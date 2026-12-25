import mongoose, { Schema, Model } from "mongoose";
import type { OwnerProfileData } from "@/lib/constants";

export interface IBusinessSettings {
  _id: mongoose.Types.ObjectId;
  singletonKey: string;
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
  updatedAt: Date;
}

const BusinessSettingsSchema = new Schema<IBusinessSettings>(
  {
    singletonKey: { type: String, required: true, unique: true, default: "primary" },
    businessName: { type: String, required: true, trim: true },
    shortTagline: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, default: "", trim: true },
    country: { type: String, default: "India", trim: true },
    phonePrimary: { type: String, default: "", trim: true },
    phoneSecondary: { type: String, default: "", trim: true },
    whatsappNumber: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    businessHours: { type: String, default: "", trim: true },
    googleMapsEmbedUrl: { type: String, default: "", trim: true },
    googleMapsDirectionsUrl: { type: String, default: "", trim: true },
    gstNumber: { type: String, default: "", trim: true },
    panNumber: { type: String, default: "", trim: true },
    socialLinks: {
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    ownerProfiles: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        designation: { type: String, required: true },
        bio: { type: String, default: "" },
        photoUrl: { type: String, default: "" },
        isPlaceholder: { type: Boolean, default: false },
        phone: { type: String, default: "" },
        email: { type: String, default: "" },
      },
    ],
    seo: {
      defaultTitle: { type: String, required: true },
      defaultDescription: { type: String, required: true },
      keywords: [{ type: String }],
      ogImage: { type: String, default: "/images/hero-interior.png" },
    },
  },
  { timestamps: true }
);

export const BusinessSettings: Model<IBusinessSettings> =
  mongoose.models.BusinessSettings ||
  mongoose.model<IBusinessSettings>("BusinessSettings", BusinessSettingsSchema);
