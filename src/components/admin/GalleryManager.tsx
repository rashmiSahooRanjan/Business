"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ImageUploadButton } from "./ImageUploadButton";

interface GalleryRow {
  id: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  description: string;
  isSample: boolean;
}

export function GalleryManager({
  categories,
}: {
  categories: { slug: string; name: string }[];
}) {
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug || "interior-solutions");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [isSample, setIsSample] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/gallery");
      const data = await res.json();
      if (!res.ok) setError(data.error || "Unable to load gallery.");
      else setItems(data.items || []);
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!image.trim()) {
      setError("Please upload an image or enter a valid image URL.");
      return;
    }
    setSaving(true);
    setError(null);
    const cat = categories.find((c) => c.slug === categorySlug);

    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          categorySlug,
          categoryName: cat?.name || categorySlug,
          image,
          description,
          isSample,
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not add gallery item.");
      else {
        setTitle("");
        setImage("");
        setDescription("");
        setIsSample(false);
        await load();
      }
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this image from the gallery?")) return;
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-charcoal">
          Manage Gallery
        </h2>
        <p className="text-sm text-charcoal-muted">
          Upload completed project photographs or illustrative material visuals.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="bg-white border border-sand rounded-xl p-5 shadow-card space-y-4"
      >
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          Add Gallery Image
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            placeholder="Image title (e.g., Completed Kitchen Laminate Work)"
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select
            className="input-field bg-white"
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <input
            placeholder="Paste image URL or click Upload Photo"
            className="input-field flex-1 min-w-[200px]"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <ImageUploadButton label="Upload Photo" onUploaded={(url) => setImage(url)} />
        </div>
        <input
          placeholder="Short description (optional)"
          className="input-field"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-charcoal">
            <input
              type="checkbox"
              checked={isSample}
              onChange={(e) => setIsSample(e.target.checked)}
            />
            Label as &ldquo;Illustrative Visual&rdquo; (uncheck for actual completed projects)
          </label>
          <button type="submit" disabled={saving} className="btn-primary py-2 px-4 text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? "Adding..." : "Add to Gallery"}</span>
          </button>
        </div>
      </form>

      {loading ? (
        <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
          Loading gallery...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-sand rounded-xl overflow-hidden shadow-card flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-parchment">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                {item.isSample && (
                  <span className="absolute top-2 left-2 rounded-full bg-charcoal/80 px-2 py-0.5 text-[10px] text-ivory">
                    Illustrative
                  </span>
                )}
              </div>
              <div className="p-3.5 flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-sm text-charcoal">{item.title}</p>
                  <p className="text-xs text-charcoal-muted">{item.categoryName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded hover:bg-red-50 text-red-600"
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
