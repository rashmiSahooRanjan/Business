"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { ImageUploadButton } from "./ImageUploadButton";

interface Spec {
  label: string;
  value: string;
}

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  specifications: Spec[];
  images: string[];
  featured: boolean;
  isActive: boolean;
  isIllustrative: boolean;
}

interface CategoryRef {
  slug: string;
  name: string;
}

const emptyForm = {
  name: "",
  slug: "",
  categorySlug: "",
  categoryName: "",
  shortDescription: "",
  description: "",
  image: "/images/cat-plywood.svg",
  featured: false,
  isActive: true,
  isIllustrative: false,
};

export function ProductsManager({ categories }: { categories: CategoryRef[] }) {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [syncingCivil, setSyncingCivil] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleSyncCivil() {
    setSyncingCivil(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/seed-civil", { method: "POST" });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not add Civil Work items.");
      else {
        setNotice(data.message || "Civil Work items synced.");
        setCategoryFilter("civil-work");
        await loadProducts();
      }
    } catch {
      setError("Network error while syncing Civil Work items.");
    } finally {
      setSyncingCivil(false);
    }
  }

  const visibleProducts =
    categoryFilter === "all"
      ? products
      : products.filter((p) => p.categorySlug === categoryFilter);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (!res.ok) setError(data.error || "Unable to load products.");
      else setProducts(data.products || []);
    } catch {
      setError("Network error while loading products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function openNew() {
    const first = categories[0];
    setEditingId(null);
    setForm({
      ...emptyForm,
      categorySlug: first?.slug || "plywood",
      categoryName: first?.name || "Plywood",
    });
    setModalOpen(true);
  }

  function openEdit(item: ProductItem) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      slug: item.slug,
      categorySlug: item.categorySlug,
      categoryName: item.categoryName,
      shortDescription: item.shortDescription,
      description: item.description,
      image: item.images[0] || "",
      featured: item.featured,
      isActive: item.isActive,
      isIllustrative: item.isIllustrative,
    });
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const slugVal =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

    const payload = {
      name: form.name,
      slug: slugVal,
      categorySlug: form.categorySlug,
      categoryName: form.categoryName,
      shortDescription: form.shortDescription,
      description: form.description,
      images: [form.image],
      featured: form.featured,
      isActive: form.isActive,
      isIllustrative: form.isIllustrative,
      specifications: [],
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save product.");
      } else {
        setModalOpen(false);
        await loadProducts();
      }
    } catch {
      setError("Network error while saving product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product permanently?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } else {
      const data = await res.json();
      setError(data.error || "Could not delete product.");
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            Manage Products
          </h2>
          <p className="text-sm text-charcoal-muted">
            Add, edit, feature, or remove catalog products and Civil Work items, and upload photos.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter products by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-md border border-stone-250 bg-white px-3 py-2 text-xs sm:text-sm text-charcoal"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={syncingCivil}
            onClick={handleSyncCivil}
            className="btn-secondary py-2 px-3.5 text-xs sm:text-sm disabled:opacity-60"
          >
            {syncingCivil ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Sync Civil Work</span>
          </button>
          <button type="button" onClick={openNew} className="btn-primary py-2 px-4 text-xs sm:text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {notice}
        </div>
      )}

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          Loading products...
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          No products found in this view yet. Click &ldquo;Sync Civil Work&rdquo; to add all 12
          exterior Civil Work items, &ldquo;Add Product&rdquo;, or run{" "}
          <code className="bg-parchment px-1.5 py-0.5 rounded">npm run seed</code> to populate the starter catalog.
        </div>
      ) : (
        <div className="bg-white border border-sand rounded-xl overflow-x-auto shadow-card">
          <table className="w-full text-sm text-left min-w-[680px]">
            <thead className="bg-parchment border-b border-sand text-xs uppercase tracking-wider text-charcoal-muted">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {visibleProducts.map((p) => (
                <tr key={p.id} className="hover:bg-ivory/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0] || "/images/cat-interior-solutions.jpg"}
                        alt={p.name}
                        className="h-11 w-14 rounded object-cover border border-sand shrink-0"
                      />
                      <div>
                        <p className="font-medium text-charcoal">{p.name}</p>
                        <p className="text-xs text-charcoal-muted">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-charcoal-soft">{p.categoryName}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          p.isActive
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-sand text-charcoal-muted"
                        }`}
                      >
                        {p.isActive ? "Active" : "Hidden"}
                      </span>
                      {p.featured && (
                        <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 text-[11px] font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded p-1.5 text-charcoal-muted hover:bg-parchment hover:text-charcoal"
                        aria-label={`Edit ${p.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-charcoal/70 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-sand max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                {editingId ? "Edit Product" : "Add New Product"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded hover:bg-parchment"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">
                  Product Name *
                </label>
                <input
                  required
                  className="input-field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">
                    URL Slug
                  </label>
                  <input
                    className="input-field"
                    placeholder="auto-generated-from-name"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">
                    Category *
                  </label>
                  <select
                    className="input-field bg-white"
                    value={form.categorySlug}
                    onChange={(e) => {
                      const found = categories.find((c) => c.slug === e.target.value);
                      setForm({
                        ...form,
                        categorySlug: e.target.value,
                        categoryName: found?.name || e.target.value,
                      });
                    }}
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">
                  Short Description *
                </label>
                <input
                  required
                  className="input-field"
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">
                  Full Description *
                </label>
                <textarea
                  required
                  rows={3}
                  className="input-field"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-charcoal">
                  Product Image URL or Upload *
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    required
                    className="input-field flex-1 min-w-[200px]"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                  />
                  <ImageUploadButton
                    label="Upload Photo"
                    onUploaded={(url) => setForm({ ...form, image: url, isIllustrative: false })}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-2 text-sm text-charcoal">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  Active / Visible
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isIllustrative}
                    onChange={(e) => setForm({ ...form, isIllustrative: e.target.checked })}
                  />
                  Mark as Illustrative Visual
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-sand">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary py-2 px-4 text-sm"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary py-2 px-5 text-sm">
                  {saving ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
