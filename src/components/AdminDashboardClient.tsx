"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  FileText,
  FolderKanban,
  Images,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquare,
  Package,
  RefreshCw,
  Settings,
} from "lucide-react";
import { ProductsManager } from "./admin/ProductsManager";
import { CategoriesManager } from "./admin/CategoriesManager";
import { GalleryManager } from "./admin/GalleryManager";
import { LeadsManager } from "./admin/LeadsManager";
import { SettingsManager } from "./admin/SettingsManager";

type TabId =
  | "overview"
  | "products"
  | "categories"
  | "gallery"
  | "enquiries"
  | "quotes"
  | "settings";

interface OverviewData {
  dbConnected: boolean;
  counts: {
    products: number;
    categories: number;
    gallery: number;
    enquiries: number;
    newEnquiries: number;
    quotes: number;
    newQuotes: number;
  };
}

export function AdminDashboardClient({
  user,
}: {
  user: { name: string; email: string; role: string };
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [visitedTabs, setVisitedTabs] = useState<Record<TabId, boolean>>({
    overview: true,
    products: false,
    categories: false,
    gallery: false,
    enquiries: false,
    quotes: false,
    settings: false,
  });
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [categoriesRef, setCategoriesRef] = useState<{ slug: string; name: string }[]>([]);
  const [syncingCivil, setSyncingCivil] = useState(false);
  const [syncNotice, setSyncNotice] = useState<{ ok: boolean; text: string } | null>(null);

  function selectTab(tab: TabId) {
    setActiveTab(tab);
    setVisitedTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
  }

  async function handleSyncCivil() {
    setSyncingCivil(true);
    setSyncNotice(null);
    try {
      const res = await fetch("/api/admin/seed-civil", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setSyncNotice({ ok: false, text: data.error || "Could not sync Civil Work items." });
      } else {
        setSyncNotice({ ok: true, text: data.message || "Civil Work items synced." });
        await loadOverview();
      }
    } catch {
      setSyncNotice({ ok: false, text: "Network error while syncing Civil Work items." });
    } finally {
      setSyncingCivil(false);
    }
  }

  async function loadOverview() {
    try {
      const [ovRes, catRes] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/categories"),
      ]);
      if (ovRes.ok) setOverview(await ovRes.json());
      if (catRes.ok) {
        const catData = await catRes.json();
        setCategoriesRef(
          (catData.categories || []).map((c: { slug: string; name: string }) => ({
            slug: c.slug,
            name: c.name,
          }))
        );
      }
    } catch {
      // handled gracefully in UI
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderKanban },
    { id: "gallery", label: "Gallery", icon: Images },
    { id: "enquiries", label: "Enquiries", icon: MessageSquare },
    { id: "quotes", label: "Quotations", icon: FileText },
    { id: "settings", label: "Owners & Settings", icon: Settings },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-sand">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Admin Workspace
          </p>
          <h1 className="font-serif text-3xl font-semibold text-charcoal mt-1">
            Sahoo Interior Solution Dashboard
          </h1>
          <p className="text-xs text-charcoal-muted mt-1">
            Signed in as {user.name} ({user.email}) · Role: {user.role}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="btn-secondary py-2 px-4 text-xs sm:text-sm"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 py-5 border-b border-sand mb-7">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "bg-charcoal text-ivory"
                  : "bg-white text-charcoal-soft border border-sand hover:bg-ivory hover:text-wood-dark"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {overview && !overview.dbConnected && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              MongoDB is not yet connected. Configure <code>MONGODB_URI</code> in{" "}
              <code>.env.local</code> and run <code>npm run seed</code> to persist products,
              gallery uploads, enquiries, quotation requests, and settings.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Products", value: overview?.counts.products ?? "—", tab: "products" as TabId },
              { label: "Categories", value: overview?.counts.categories ?? "—", tab: "categories" as TabId },
              {
                label: "New Enquiries",
                value: overview ? `${overview.counts.newEnquiries} / ${overview.counts.enquiries}` : "—",
                tab: "enquiries" as TabId,
              },
              {
                label: "New Quotations",
                value: overview ? `${overview.counts.newQuotes} / ${overview.counts.quotes}` : "—",
                tab: "quotes" as TabId,
              },
            ].map((card) => (
              <button
                key={card.label}
                type="button"
                onClick={() => selectTab(card.tab)}
                className="text-left bg-white border border-sand rounded-xl p-6 shadow-card hover:border-wood transition-colors"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-charcoal-muted font-semibold">
                  {card.label}
                </p>
                <p className="font-serif text-3xl font-semibold text-charcoal mt-2">
                  {card.value}
                </p>
              </button>
            ))}
          </div>

          <div className="bg-white border border-sand rounded-xl p-6 shadow-card space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-charcoal">
                  Quick Actions
                </h2>
                <p className="text-sm text-charcoal-muted mt-1">
                  Manage products, upload real photographs, update owner profiles, review enquiries,
                  or sync the 12 exterior Civil Work items into MongoDB.
                </p>
              </div>
              <button
                type="button"
                disabled={syncingCivil}
                onClick={handleSyncCivil}
                className="btn-secondary py-2 px-4 text-xs sm:text-sm shrink-0 disabled:opacity-60"
              >
                {syncingCivil ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{syncingCivil ? "Syncing..." : "Sync Civil Work (12 Items)"}</span>
              </button>
            </div>
            {syncNotice && (
              <div
                role="status"
                className={`rounded-md border px-4 py-2.5 text-sm flex items-center gap-2 ${
                  syncNotice.ok
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {syncNotice.ok && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span>{syncNotice.text}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {visitedTabs.products && (
        <div className={activeTab === "products" ? "" : "hidden"}>
          <ProductsManager categories={categoriesRef} />
        </div>
      )}
      {visitedTabs.categories && (
        <div className={activeTab === "categories" ? "" : "hidden"}>
          <CategoriesManager onChanged={loadOverview} />
        </div>
      )}
      {visitedTabs.gallery && (
        <div className={activeTab === "gallery" ? "" : "hidden"}>
          <GalleryManager categories={categoriesRef} />
        </div>
      )}
      {visitedTabs.enquiries && (
        <div className={activeTab === "enquiries" ? "" : "hidden"}>
          <LeadsManager type="enquiries" />
        </div>
      )}
      {visitedTabs.quotes && (
        <div className={activeTab === "quotes" ? "" : "hidden"}>
          <LeadsManager type="quotes" />
        </div>
      )}
      {visitedTabs.settings && (
        <div className={activeTab === "settings" ? "" : "hidden"}>
          <SettingsManager />
        </div>
      )}
    </div>
  );
}
