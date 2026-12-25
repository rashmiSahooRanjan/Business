import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-parchment min-h-[calc(100vh-5rem)]">{children}</div>;
}
