import mongoose, { Schema, Model } from "mongoose";

export interface IGalleryItem {
  _id: mongoose.Types.ObjectId;
  title: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  description: string;
  isSample: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    categorySlug: { type: String, required: true, trim: true, index: true },
    categoryName: { type: String, required: true, trim: true, maxlength: 120 },
    image: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true, maxlength: 600 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

GallerySchema.index({ createdAt: -1 });

export const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem || mongoose.model<IGalleryItem>("GalleryItem", GallerySchema);
