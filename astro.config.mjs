// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// TODO(#5): trocar pela URL gerada na Vercel
const SITE = "https://portifoliojv.vercel.app";

export default defineConfig({
	site: SITE,
	i18n: {
		defaultLocale: "pt",
		locales: ["pt", "en"],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		mdx(),
		sitemap({
			// A página secreta não entra no sitemap.
			filter: (page) => !page.includes("/persona"),
			i18n: {
				defaultLocale: "pt",
				locales: { pt: "pt-BR", en: "en-US" },
			},
		}),
	],
});
