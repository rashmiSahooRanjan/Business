"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { ImageUploadButton } from "./ImageUploadButton";

export interface AdminCategory {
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

const emptyCat = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  image: "/images/cat-interior-solutions.jpg",
  highlightsText: "",
  whatsappMessage: "Hello Sahoo Interior Solution, I am interested in this category. Please share details.",
  sortOrder: 12,
  isActive: true,
};

export function CategoriesManager({ onChanged }: { onChanged?: () => void }) {
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCat);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/categories");
      const data = await res.json();
      if (!res.ok) setError(data.error || "Unable to load categories.");
      else setCategories(data.categories || []);
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openEdit(c: AdminCategory) {
    setEditingId(c.id);
    setForm({
      name: c.name,
      slug: c.slug,
      shortDescription: c.shortDescription,
      description: c.description,
      image: c.image,
      highlightsText: (c.highlights || []).join("\n"),
      whatsappMessage: c.whatsappMessage,
      sortOrder: c.sortOrder,
      isActive: c.isActive,
    });
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      slug:
        form.slug.trim() ||
        form.name
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-"),
      shortDescription: form.shortDescription,
      description: form.description,
      image: form.image,
      highlights: form.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      whatsappMessage: form.whatsappMessage,
      sortOrder: Number(form.sortOrder) || 100,
      isActive: form.isActive,
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/categories/${editingId}` : "/api/admin/categories",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not save category.");
      else {
        setModalOpen(false);
        await load();
        onChanged?.();
      }
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this category?")) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      onChanged?.();
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            Manage Categories
          </h2>
          <p className="text-sm text-charcoal-muted">
            Update category descriptions, imagery, ordering, and tailored WhatsApp messages.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(emptyCat);
            setModalOpen(true);
          }}
          className="btn-primary py-2.5 px-4 text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Category</span>
        </button>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          Loading categories...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white border border-sand rounded-xl p-4 shadow-card flex items-start gap-4"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-16 w-20 rounded-md object-cover border border-sand shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-charcoal-muted">/{cat.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="p-1.5 rounded hover:bg-parchment text-charcoal-muted"
                      aria-label={`Edit ${cat.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id)}
                      className="p-1.5 rounded hover:bg-red-50 text-red-600"
                      aria-label={`Delete ${cat.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-charcoal-soft mt-1.5 line-clamp-2">
                  {cat.shortDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[100] bg-charcoal/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-sand max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                {editingId ? "Edit Category" : "Add Category"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded hover:bg-parchment">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Name *</label>
                  <input required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Slug</label>
                  <input className="input-field" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">Short Description *</label>
                <input required className="input-field" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">Full Description *</label>
                <textarea required rows={3} className="input-field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">Image URL or Upload *</label>
                <div className="flex flex-wrap gap-2">
                  <input required className="input-field flex-1 min-w-[200px]" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                  <ImageUploadButton label="Upload" onUploaded={(url) => setForm({ ...form, image: url })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">Highlights (one per line)</label>
                <textarea rows={3} className="input-field" value={form.highlightsText} onChange={(e) => setForm({ ...form, highlightsText: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">WhatsApp Pre-filled Message *</label>
                <textarea required rows={2} className="input-field" value={form.whatsappMessage} onChange={(e) => setForm({ ...form, whatsappMessage: e.target.value })} />
              </div>
              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                  Active
                </label>
                <div className="flex items-center gap-2 text-sm">
                  <span>Order:</span>
                  <input type="number" className="input-field w-20" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-sand">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 px-4 text-sm">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary py-2 px-5 text-sm">{saving ? "Saving..." : "Save Category"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
