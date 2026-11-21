import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// crmweb -- hand-built alternative client (usr/crmweb), same REST API as
// gen/web (port 5200) but its own dev server port so both can run side by
// side. strictPort avoids silently drifting to another port on conflict.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5090,
    strictPort: true,
  },
  preview: {
    port: 5090,
    strictPort: true,
  },
});
