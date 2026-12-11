import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Items from "./src/Utils/Items";
import { pageMetadataPlugin } from "./scripts/pageMetadataPlugin.mjs";

export default defineConfig({
  plugins: [react(), pageMetadataPlugin(Items)],
  esbuild: {
    include: /src\/.*\.js$/,
    exclude: [],
    loader: "jsx",
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  build: {
    outDir: "build",
  },
  test: {
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
  },
});
