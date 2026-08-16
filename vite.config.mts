import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds a single self-contained bundle that index.html includes with a plain
// <script type="module">. Output is committed, so the site stays statically
// hostable (GitHub Pages, http-server) with no build step at serve time —
// the toolchain is a development concern only.
export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: false,            // public/ is served from the repo root as-is
  build: {
    outDir: "assets/experience",
    emptyOutDir: true,
    target: "es2020",
    sourcemap: false,
    rollupOptions: {
      input: "src/main.tsx",
      output: {
        // Stable filenames so index.html's reference never needs updating.
        entryFileNames: "experience.js",
        chunkFileNames: "experience-[name].js",
        assetFileNames: "experience.[ext]",
      },
    },
  },
});
