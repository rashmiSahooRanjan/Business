import mongoose, { Schema, Model } from "mongoose";

export interface IQuoteRequest {
  _id: mongoose.Types.ObjectId;
  customerName: string;
  phone: string;
  email: string;
  category: string;
  description: string;
  quantity: string;
  location: string;
  additionalMessage: string;
  status: "new" | "contacted" | "quoted" | "closed";
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuoteRequestSchema = new Schema<IQuoteRequest>(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    email: { type: String, default: "", trim: true, maxlength: 150 },
    category: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2500 },
    quantity: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    additionalMessage: { type: String, default: "", trim: true, maxlength: 1500 },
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

QuoteRequestSchema.index({ createdAt: -1 });

export const QuoteRequest: Model<IQuoteRequest> =
  mongoose.models.QuoteRequest ||
  mongoose.model<IQuoteRequest>("QuoteRequest", QuoteRequestSchema);
