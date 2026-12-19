import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Syed Waqar Raza Zaidi — AI Engineer",
    short_name: "Waqar Zaidi",
    description:
      "Portfolio of Syed Waqar Raza Zaidi, AI Engineer in Islamabad, Pakistan: LLM/RAG, Python automation and machine-learning projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
