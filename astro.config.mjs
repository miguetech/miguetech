// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, hreflang alternates and the sitemap.
  site: "https://miguetech.vercel.app",

  // Keep one canonical URL shape: /es/ and /en/.
  trailingSlash: "always",

  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      // /es/ and /en/ are the real URLs; "/" redirects to the default locale.
      prefixDefaultLocale: true,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es",
          en: "en",
        },
      },
    }),
  ],

  // Self-hosted, preloaded and cache-friendly web font (no third-party request).
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Montserrat",
      cssVariable: "--font-montserrat",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel(),
});
