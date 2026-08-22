import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site:
// https://carat-viplh.github.io/linda.github.io/
export default defineConfig({
  plugins: [react()],
  base: "/linda.github.io/",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
