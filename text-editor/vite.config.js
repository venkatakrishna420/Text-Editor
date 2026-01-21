import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite"
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      // Entry point of your library
      entry: path.resolve(__dirname, "src/index.js"),
      // Name of the global variable for UMD builds
      name: "AccioReactTextEditor",
      // Output file names
      fileName: (format) => `react-text-editor.${format}.js`,
    },
    rollupOptions: {
      // Don't bundle React, ReactDOM
      external: ["react", "react-dom"],
      output: {
        // Global variable names for UMD builds
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});

