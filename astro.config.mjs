import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import { writeFile } from "node:fs/promises";

const site = "https://www.lezojeda.com";

// El dominio vive solo acá: el CNAME de GitHub Pages se genera en el build.
const cname = {
	name: "cname",
	hooks: {
		"astro:build:done": async ({ dir }) => {
			await writeFile(new URL("CNAME", dir), new URL(site).host);
		},
	},
};

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [mdx(), sitemap(), react(), cname],
	i18n: {
		defaultLocale: "en",
		locales: ["es", "en"],
	},
});
