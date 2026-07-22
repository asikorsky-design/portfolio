// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';


// https://astro.build/config
export default defineConfig({
  // your configuration options here...
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://a-sikorsky.vercel.app',
  integrations: [sitemap(), mdx()],
  devToolbar: {
    // Отключить панель инструментов разработчика
    enabled: false
  },
  image: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "framerusercontent.com",
        },
      ],
    },

});
