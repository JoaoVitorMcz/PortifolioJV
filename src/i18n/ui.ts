export const languages = {
	pt: "Português",
	en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "pt";

/** Valor do atributo `lang` do <html> para cada idioma. */
export const htmlLang: Record<Lang, string> = {
	pt: "pt-BR",
	en: "en",
};

/** Valor de `og:locale` para cada idioma. */
export const ogLocale: Record<Lang, string> = {
	pt: "pt_BR",
	en: "en_US",
};

/**
 * Rótulos da interface. O português é a fonte; o inglês precisa ter as
 * mesmas chaves (o TypeScript avisa se faltar alguma).
 */
const pt = {
	"site.title": "João Vitor · Dev Full Stack",
	"site.description":
		"Portfólio de João Vitor Menezes Cortez, desenvolvedor full stack em TypeScript, Node.js e React.",
	"home.placeholder": "Em construção. A ficha está sendo preenchida.",
	"seo.ogImageAlt":
		"João Vitor Menezes Cortez, dev full stack, em letras em blocos azul e branco sobre fundo escuro.",
	"seo.jobTitle": "Desenvolvedor full stack",
} as const;

export const ui: Record<Lang, Record<keyof typeof pt, string>> = {
	pt,
	en: {
		"site.title": "João Vitor · Full Stack Dev",
		"site.description":
			"Portfolio of João Vitor Menezes Cortez, full stack developer in TypeScript, Node.js and React.",
		"home.placeholder":
			"Under construction. The character sheet is being filled in.",
		"seo.ogImageAlt":
			"João Vitor Menezes Cortez, full stack dev, in sky-blue and white block letters on a dark background.",
		"seo.jobTitle": "Full stack developer",
	},
};
