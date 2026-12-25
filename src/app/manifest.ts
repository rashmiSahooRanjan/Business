import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sahoo Interior Solution",
    short_name: "Sahoo Interior",
    description:
      "Complete interior and home improvement materials in Mahanga, Cuttack, Odisha.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#1E1D1B",
    icons: [
      {
        src: "/images/logo-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
