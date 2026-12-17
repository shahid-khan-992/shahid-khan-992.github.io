import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from the root of https://shahid-khan-992.github.io/
export default defineConfig({
  plugins: [react()],
  base: "/",
});
