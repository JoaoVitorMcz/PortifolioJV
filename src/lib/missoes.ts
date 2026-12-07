import { type CollectionEntry, getCollection } from "astro:content";
import { defaultLang, type Lang } from "../i18n/ui";

type Missao = CollectionEntry<"missoes">;

/** Slug da missão, igual nos dois idiomas: `en/pc-forge` vira `pc-forge`. */
export function slugDe(missao: Missao): string {
	return missao.id.split("/").at(-1) ?? missao.id;
}

/**
 * Missões de um idioma, em ordem. O português fica na raiz da coleção e as
 * traduções em uma pasta com o código do idioma (`src/content/missoes/en/`).
 */
export async function getMissoes(lang: Lang): Promise<Missao[]> {
	const missoes = await getCollection("missoes", ({ id }) =>
		lang === defaultLang ? !id.includes("/") : id.startsWith(`${lang}/`),
	);
	return missoes.sort((a, b) => a.data.ordem - b.data.ordem);
}
