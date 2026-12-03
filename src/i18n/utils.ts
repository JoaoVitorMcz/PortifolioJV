import { defaultLang, type Lang, languages, ui } from "./ui";

export function getLangFromUrl(url: URL): Lang {
	const [, segment] = url.pathname.split("/");
	return segment && segment in languages ? (segment as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
	return (key: keyof (typeof ui)[Lang]) =>
		ui[lang][key] ?? ui[defaultLang][key];
}
