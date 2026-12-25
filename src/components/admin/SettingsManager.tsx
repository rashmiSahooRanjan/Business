"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import type { BusinessSettingsDTO } from "@/lib/data";
import { ImageUploadButton } from "./ImageUploadButton";

export function SettingsManager() {
  const [settings, setSettings] = useState<BusinessSettingsDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [keywordsText, setKeywordsText] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/settings");
        const data = await res.json();
        if (data.settings) {
          setSettings(data.settings);
          setKeywordsText((data.settings.seo?.keywords || []).join(", "));
        }
      } catch {
        setError("Could not load settings.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setError(null);
    setSavedMsg(null);

    try {
      const payload = {
        ...settings,
        seo: {
          ...settings.seo,
          keywords: keywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        },
      };

      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Failed to save settings.");
      else setSavedMsg("Business details, owner profiles, and SEO settings saved.");
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading || !settings) {
    return (
      <div className="bg-white border border-sand rounded-xl p-8 text-sm text-charcoal-muted">
        Loading business settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            Business, Owners &amp; SEO Settings
          </h2>
          <p className="text-sm text-charcoal-muted">
            Update contact details, owner portraits/bios, and Google SEO metadata.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn-primary py-2.5 px-5 text-sm">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? "Saving..." : "Save All Changes"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Business Contact Details */}
      <div className="bg-white border border-sand rounded-xl p-6 shadow-card space-y-4">
        <h3 className="font-serif text-xl font-semibold text-charcoal border-b border-sand pb-3">
          Business Contact Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Business Name</label>
            <input
              required
              className="input-field"
              value={settings.businessName}
              onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="contact@yourdomain.com"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Primary Phone</label>
            <input
              className="input-field"
              value={settings.phonePrimary}
              onChange={(e) => setSettings({ ...settings, phonePrimary: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Secondary Phone</label>
            <input
              className="input-field"
              value={settings.phoneSecondary}
              onChange={(e) => setSettings({ ...settings, phoneSecondary: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">
              WhatsApp Number (digits with country code, e.g. 918249424285)
            </label>
            <input
              required
              className="input-field"
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Business Hours</label>
            <input
              className="input-field"
              value={settings.businessHours}
              onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-charcoal mb-1">Full Address</label>
          <textarea
            rows={2}
            required
            className="input-field"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">GST Number</label>
            <input
              className="input-field"
              value={settings.gstNumber}
              onChange={(e) => setSettings({ ...settings, gstNumber: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">PAN Number</label>
            <input
              className="input-field"
              value={settings.panNumber}
              onChange={(e) => setSettings({ ...settings, panNumber: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Google Maps Embed URL</label>
            <input
              className="input-field"
              placeholder="Optional custom Google Maps embed iframe URL"
              value={settings.googleMapsEmbedUrl}
              onChange={(e) => setSettings({ ...settings, googleMapsEmbedUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Google Maps Directions Link</label>
            <input
              className="input-field"
              value={settings.googleMapsDirectionsUrl}
              onChange={(e) => setSettings({ ...settings, googleMapsDirectionsUrl: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Owner Profiles (Both Owners) */}
      <div className="bg-white border border-sand rounded-xl p-6 shadow-card space-y-6">
        <h3 className="font-serif text-xl font-semibold text-charcoal border-b border-sand pb-3">
          Owner Profiles (2 Owners)
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {settings.ownerProfiles.map((owner, idx) => (
            <div
              key={owner.id}
              className="rounded-xl border border-sand bg-ivory/60 p-5 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                Owner {idx + 1}
              </p>
              <input
                placeholder="Owner Full Name"
                className="input-field"
                value={owner.name}
                onChange={(e) => {
                  const next = [...settings.ownerProfiles];
                  next[idx] = { ...next[idx], name: e.target.value, isPlaceholder: false };
                  setSettings({ ...settings, ownerProfiles: next });
                }}
              />
              <input
                placeholder="Designation"
                className="input-field"
                value={owner.designation}
                onChange={(e) => {
                  const next = [...settings.ownerProfiles];
                  next[idx] = { ...next[idx], designation: e.target.value };
                  setSettings({ ...settings, ownerProfiles: next });
                }}
              />
              <textarea
                rows={3}
                placeholder="Short biography"
                className="input-field"
                value={owner.bio}
                onChange={(e) => {
                  const next = [...settings.ownerProfiles];
                  next[idx] = { ...next[idx], bio: e.target.value };
                  setSettings({ ...settings, ownerProfiles: next });
                }}
              />
              <div className="space-y-2">
                <label className="block text-xs font-medium text-charcoal">
                  Real Owner Photograph
                </label>
                <div className="flex flex-wrap gap-2 items-center">
                  <input
                    placeholder="Photo URL (leave empty for placeholder)"
                    className="input-field flex-1 min-w-[160px]"
                    value={owner.photoUrl}
                    onChange={(e) => {
                      const next = [...settings.ownerProfiles];
                      next[idx] = { ...next[idx], photoUrl: e.target.value };
                      setSettings({ ...settings, ownerProfiles: next });
                    }}
                  />
                  <ImageUploadButton
                    label="Upload Photo"
                    onUploaded={(url) => {
                      const next = [...settings.ownerProfiles];
                      next[idx] = { ...next[idx], photoUrl: url, isPlaceholder: false };
                      setSettings({ ...settings, ownerProfiles: next });
                    }}
                  />
                </div>
              </div>
              <input
                placeholder="Direct Phone (optional)"
                className="input-field"
                value={owner.phone || ""}
                onChange={(e) => {
                  const next = [...settings.ownerProfiles];
                  next[idx] = { ...next[idx], phone: e.target.value };
                  setSettings({ ...settings, ownerProfiles: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SEO Settings */}
      <div className="bg-white border border-sand rounded-xl p-6 shadow-card space-y-4">
        <h3 className="font-serif text-xl font-semibold text-charcoal border-b border-sand pb-3">
          Website SEO Metadata
        </h3>
        <div>
          <label className="block text-xs font-medium text-charcoal mb-1">Default Page Title</label>
          <input
            required
            className="input-field"
            value={settings.seo.defaultTitle}
            onChange={(e) =>
              setSettings({ ...settings, seo: { ...settings.seo, defaultTitle: e.target.value } })
            }
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-charcoal mb-1">Meta Description</label>
          <textarea
            rows={2}
            required
            className="input-field"
            value={settings.seo.defaultDescription}
            onChange={(e) =>
              setSettings({
                ...settings,
                seo: { ...settings.seo, defaultDescription: e.target.value },
              })
            }
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-charcoal mb-1">
            Keywords (comma-separated)
          </label>
          <input
            className="input-field"
            value={keywordsText}
            onChange={(e) => setKeywordsText(e.target.value)}
          />
        </div>
      </div>
    </form>
  );
}
