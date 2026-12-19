import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig(() => {
  return {
    
    plugins: [react(), tailwindcss(), VitePWA({
      devOptions: {
  enabled: true,
},
  registerType: "autoUpdate",
  workbox: {
    // Navigations to these must reach the server, not the SPA fallback.
    navigateFallbackDenylist: [/^\/rss\.xml$/, /^\/feed\.xml$/, /^\/sitemap\.xml$/, /^\/api\//],
  },
  includeAssets: ["favicon-32.png", "apple-touch-icon.png"],
  manifest: {
    name: "Dev Udainiya — The Ruler's Playbook",
    short_name: "Dev Udainiya",
    description: "Novelist. Governance student. Teacher. Essays, Hindi writing, and the world of Beyond the Line.",
    theme_color: "#0d0b08",
    background_color: "#0d0b08",
    display: "standalone",
    start_url: "/",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-192-maskable.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  },
})],
    resolve: {
      alias: {
    '@': import.meta.dirname,
      },
    },
    build: {
      rollupOptions: {
        output: {
      codeSplitting: {
        groups: [
          { name: 'react', test: /node_modules[\\/](react|react-dom|react-router-dom)[\\/]/ },
          { name: 'motion', test: /node_modules[\\/](framer-motion|motion)[\\/]/ },
          { name: 'icons', test: /node_modules[\\/](lucide-react|react-icons)[\\/]/ },
          { name: 'supabase', test: /node_modules[\\/]@supabase[\\/]supabase-js[\\/]/ },
        ],
      },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
