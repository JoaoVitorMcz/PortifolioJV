import { type CollectionEntry, getCollection } from "astro:content";
import { defaultLang, type Lang } from "../i18n/ui";

type Missao = CollectionEntry<"missoes">;

/** Slug da missão, igual nos dois idiomas: `en/pc-forge` vira `pc-forge`. */
export function slugDe(missao: Missao): string {
	return missao.id.split("/").at(-1) ?? missao.id;
}

/**
 * Ainda tem texto do João por escrever? Um trecho `[entre colchetes]` no
 * resumo ou nas etapas tira a missão em curso do site até ser preenchido.
 */
export function temPlaceholder(missao: Missao): boolean {
	const { resumo, etapas } = missao.data;
	return [resumo, ...Object.values(etapas ?? {})].some((texto) =>
		/\[[^\]]+\]/.test(texto),
	);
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
