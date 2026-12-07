// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

// TODO(#5): trocar pela URL gerada na Vercel
const SITE = "https://portifoliojv.vercel.app";

export default defineConfig({
	site: SITE,
	// Fontes OFL baixadas no build e servidas pelo próprio site (nada de CDN externa).
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Jost",
			cssVariable: "--font-jost",
			weights: ["700 900"],
			styles: ["italic"],
			// latin-ext para o ō de Tetsumyō, Meikō e Rendō.
			subsets: ["latin", "latin-ext"],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.fontsource(),
			name: "Archivo",
			cssVariable: "--font-archivo",
			weights: ["400 700"],
			styles: ["normal", "italic"],
			subsets: ["latin"],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.fontsource(),
			name: "IBM Plex Mono",
			cssVariable: "--font-plex-mono",
			weights: [400, 500],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["monospace"],
		},
	],
	i18n: {
		defaultLocale: "pt",
		locales: ["pt", "en"],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		mdx(),
		sitemap({
			// Fora do sitemap: a página secreta e, até a #18, o inglês provisório.
			filter: (page) => !page.includes("/persona") && !page.includes("/en/"),
			i18n: {
				defaultLocale: "pt",
				locales: { pt: "pt-BR", en: "en" },
			},
		}),
	],
});
