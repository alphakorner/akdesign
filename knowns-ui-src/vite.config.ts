import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "ak-variant-names",
      enforce: "pre",
      transform(code, id) {
        if (!/\/src\/demos\/[^/]+\.tsx$/.test(id)) return;
        return code.replace(/\bv\(("(?:[^"\\]|\\.)*"),\s*([A-Za-z_$][\w$]*)\s*\)/g, (_m, n, f) => `v(${n}, ${f}, "${f}")`);
      },
    },
    react(),
    tailwindcss(),
  ],
  esbuild: { keepNames: true },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
  build: {
    outDir: process.env.OUT_DIR || "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 4000,
    assetsDir: "assets",
  },
});
