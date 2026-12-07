import { defaultLang, type Lang, languages, ui } from "./ui";

export function getLangFromUrl(url: URL): Lang {
	const [, segment] = url.pathname.split("/");
	return segment && segment in languages ? (segment as Lang) : defaultLang;
}

/** Caminho equivalente em outro idioma: `/en/x` ↔ `/x`. */
export function getLocalizedPath(pathname: string, lang: Lang): string {
	const current = getLangFromUrl(new URL(pathname, "http://x"));
	const bare =
		current === defaultLang
			? pathname
			: pathname.slice(current.length + 1) || "/";
	return lang === defaultLang ? bare : `/${lang}${bare}`;
}

export function useTranslations(lang: Lang) {
	return (key: keyof (typeof ui)[Lang]) =>
		ui[lang][key] ?? ui[defaultLang][key];
}

/**
 * Rotas de `src/pages/[...lang]/`: o português na raiz (`lang` vazio) e os
 * outros idiomas com prefixo, como `/en/`.
 */
export function langPaths() {
	return (Object.keys(languages) as Lang[]).map((lang) => ({
		params: { lang: lang === defaultLang ? undefined : lang },
		props: { lang },
	}));
}
