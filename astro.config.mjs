import { defineConfig } from "astro/config";

const base = process.env.ASTRO_BASE ?? "/";
const site = process.env.ASTRO_SITE;

// https://astro.build/config
export default defineConfig({
  output: "static",
  ...(site ? { site } : {}),
  base,
});