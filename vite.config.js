import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // 5173 is already taken by another local Vite app on IPv6 localhost.
    port: 5174,
    strictPort: true,
    host: true,
  },
});
