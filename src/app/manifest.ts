import type { MetadataRoute } from "next";

// Web app manifest: name, colours and icons for "Add to home screen" and browser UI (all modern browsers).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Job Nexus HR — staffing and recruitment across India",
    short_name: "Job Nexus HR",
    description: "Staffing and recruitment across India from our Bengaluru head office. Open jobs, no fee for candidates.",
    start_url: "/",
    display: "browser",
    background_color: "#faf9f7",
    theme_color: "#0e956a",
    lang: "en-IN",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
