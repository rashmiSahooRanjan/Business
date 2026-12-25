import mongoose, { Schema, Model } from "mongoose";

export interface IEnquiry {
  _id: mongoose.Types.ObjectId;
  customerName: string;
  phone: string;
  email: string;
  category: string;
  message: string;
  status: "new" | "contacted" | "quoted" | "closed";
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    email: { type: String, default: "", trim: true, maxlength: 150 },
    category: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ["new", "contacted", "quoted", "closed"],
      default: "new",
      index: true,
    },
    notes: { type: String, default: "", trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

EnquirySchema.index({ createdAt: -1 });

export const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
