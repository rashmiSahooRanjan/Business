import mongoose, { Schema, Model } from "mongoose";

export interface IProduct {
  _id: mongoose.Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 140,
    },
    categorySlug: { type: String, required: true, trim: true, index: true },
    categoryName: { type: String, required: true, trim: true, maxlength: 120 },
    shortDescription: { type: String, required: true, trim: true, maxlength: 260 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    specifications: [
      {
        label: { type: String, required: true, trim: true, maxlength: 80 },
        value: { type: String, required: true, trim: true, maxlength: 200 },
      },
    ],
    images: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isIllustrative: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ProductSchema.index({ categorySlug: 1, isActive: 1, featured: -1 });

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
