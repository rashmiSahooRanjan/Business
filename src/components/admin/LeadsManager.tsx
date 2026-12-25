"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Trash2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type LeadStatus = "new" | "contacted" | "quoted" | "closed";

interface LeadItem {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  category: string;
  message?: string;
  description?: string;
  quantity?: string;
  location?: string;
  additionalMessage?: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
}

const statusStyles: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-blue-800 border-blue-200",
  contacted: "bg-amber-50 text-amber-800 border-amber-200",
  quoted: "bg-purple-50 text-purple-800 border-purple-200",
  closed: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function LeadsManager({ type }: { type: "enquiries" | "quotes" }) {
  const [items, setItems] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const endpoint = type === "enquiries" ? "/api/admin/enquiries" : "/api/admin/quotes";

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(endpoint);
      const data = await res.json();
      if (!res.ok) setError(data.error || "Unable to load records.");
      else setItems(type === "enquiries" ? data.enquiries || [] : data.quotes || []);
    } catch {
      setError("Network error while loading records.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  async function updateStatus(id: string, status: LeadStatus) {
    const res = await fetch(`${endpoint}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this record permanently?")) return;
    const res = await fetch(`${endpoint}/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-charcoal">
          {type === "enquiries" ? "Customer Enquiries" : "Quotation Requests"}
        </h2>
        <p className="text-sm text-charcoal-muted">
          Review incoming requests, update follow-up status, or reply directly via WhatsApp.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          Loading...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          No {type === "enquiries" ? "customer enquiries" : "quotation requests"} recorded yet.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const waUrl = buildWhatsAppUrl(
              item.phone,
              `Hello ${item.customerName}, thank you for contacting Sahoo Interior Solution regarding ${item.category}.`
            );
            return (
              <article
                key={item.id}
                className="bg-white border border-sand rounded-xl p-5 shadow-card space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {item.customerName}
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      {item.phone}
                      {item.email ? ` • ${item.email}` : ""} •{" "}
                      {new Date(item.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                    <select
                      aria-label={`Update status for ${item.customerName}`}
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value as LeadStatus)}
                      className="rounded-md border border-stone-250 bg-parchment px-2.5 py-1 text-xs text-charcoal"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-[#1F7A4D] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#196640]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded hover:bg-red-50 text-red-600"
                      aria-label="Delete record"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="text-sm text-charcoal-soft space-y-1.5 border-t border-sand/70 pt-3">
                  <p>
                    <strong className="text-charcoal">Category:</strong> {item.category}
                  </p>
                  {type === "quotes" && (
                    <p>
                      <strong className="text-charcoal">Quantity:</strong> {item.quantity} &nbsp;|&nbsp;{" "}
                      <strong className="text-charcoal">Location:</strong> {item.location}
                    </p>
                  )}
                  <p className="whitespace-pre-line">
                    <strong className="text-charcoal">
                      {type === "quotes" ? "Description:" : "Message:"}
                    </strong>{" "}
                    {type === "quotes" ? item.description : item.message}
                  </p>
                  {item.additionalMessage && (
                    <p className="text-xs text-charcoal-muted">
                      <strong>Notes:</strong> {item.additionalMessage}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
