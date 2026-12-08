// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

// URL de produção na Vercel. Com domínio próprio, troque só aqui.
const SITE = "https://portifolio-jv-kappa.vercel.app";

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
			// Fora do sitemap: a página secreta.
			filter: (page) => !page.includes("/persona"),
			i18n: {
				defaultLocale: "pt",
				locales: { pt: "pt-BR", en: "en" },
			},
		}),
	],
});
