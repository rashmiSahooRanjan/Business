"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Loader2, Mail, MessageCircle } from "lucide-react";

interface QuoteFormProps {
  categories: string[];
  defaultCategory?: string;
  contactEmail?: string;
}

export function QuoteForm({
  categories,
  defaultCategory = "",
  contactEmail = "",
}: QuoteFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(defaultCategory || categories[0] || "");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          category,
          quantity,
          location,
          description,
          additionalMessage,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review the required quotation fields.");
      } else {
        setResult({
          message: data.message || "Quotation request submitted.",
          whatsappUrl: data.whatsappUrl,
        });
        setCustomerName("");
        setPhone("");
        setEmail("");
        setQuantity("");
        setLocation("");
        setDescription("");
        setAdditionalMessage("");
      }
    } catch {
      setError("Network error while submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-name" className="block text-sm font-medium text-charcoal mb-1.5">
            Customer Name <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="q-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="q-phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Mobile Number <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="q-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-email" className="block text-sm font-medium text-charcoal mb-1.5">
            Email Address <span className="text-charcoal-muted font-normal">(optional)</span>
          </label>
          <input
            id="q-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="q-category" className="block text-sm font-medium text-charcoal mb-1.5">
            Product / Service Category <span className="text-brand-crimson">*</span>
          </label>
          <select
            id="q-category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-quantity" className="block text-sm font-medium text-charcoal mb-1.5">
            Quantity / Estimated Scope <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="q-quantity"
            type="text"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 15 sheets, 4 doors, 2BHK flat"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="q-location" className="block text-sm font-medium text-charcoal mb-1.5">
            Delivery / Project Location <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="q-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Mahanga, Cuttack"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="q-description" className="block text-sm font-medium text-charcoal mb-1.5">
          Product / Work Description <span className="text-brand-crimson">*</span>
        </label>
        <textarea
          id="q-description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Specify thickness, preferred finish, dimensions, room type, or installation requirements..."
          className="input-field resize-y"
        />
      </div>

      <div>
        <label htmlFor="q-notes" className="block text-sm font-medium text-charcoal mb-1.5">
          Additional Message <span className="text-charcoal-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="q-notes"
          rows={2}
          value={additionalMessage}
          onChange={(e) => setAdditionalMessage(e.target.value)}
          placeholder="Preferred call-back time, site visit note, etc."
          className="input-field resize-y"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {result && (
        <div
          role="status"
          className="rounded-md border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-medium">{result.message}</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {result.whatsappUrl && (
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1F7A4D] px-4 py-2 text-xs font-medium text-white hover:bg-[#196640] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Follow up on WhatsApp</span>
              </a>
            )}
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}?subject=Quotation%20Follow-up`}
                className="inline-flex items-center gap-2 rounded-md border border-emerald-300 bg-white px-4 py-2 text-xs font-medium text-emerald-900 hover:bg-emerald-100 transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Follow up by Email</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full sm:w-auto disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Submit Quotation Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
