import type { Lang } from "./i18n/ui";
/** Dados públicos do João. Só e-mail, GitHub e LinkedIn: nada além disso. */
export const PERSON = {
	name: "João Vitor Menezes Cortez",
	email: "joaovitormcz16@gmail.com",
	github: "https://github.com/JoaoVitorMcz",
	linkedin: "https://www.linkedin.com/in/joaovitormenezescortez",
} as const;

/** Dados estruturados `Person` da home (schema.org). */
export function personJsonLd(url: URL, jobTitle: string) {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		name: PERSON.name,
		url: url.href,
		jobTitle,
		email: `mailto:${PERSON.email}`,
		sameAs: [PERSON.github, PERSON.linkedin],
	};
}

/** Currículo em PDF por idioma, em public/. Sem telefone: confira antes de trocar o arquivo. */
export const CV_PATH: Record<Lang, string> = {
	pt: "/curriculo-joao-vitor.pdf",
	en: "/resume-joao-vitor.pdf",
};

/** Equipamento (stack) por categoria. As chaves são rótulos de `ui.ts`. */
export const EQUIPAMENTO = [
	{ categoria: "equip.linguagem", itens: ["TypeScript", "JavaScript", "SQL"] },
	{ categoria: "equip.backend", itens: ["Node.js", "Express", "Sequelize"] },
	{ categoria: "equip.frontend", itens: ["React", "React Router"] },
	{ categoria: "equip.banco", itens: ["PostgreSQL", "MySQL"] },
	{
		categoria: "equip.infra",
		itens: ["Docker", "Nginx", "Redis", "GitHub Actions"],
	},
	{ categoria: "equip.treino", itens: ["Java 17", "Spring Boot"] },
] as const;

/** Imagem padrão de Open Graph, em public/. */
export const OG_IMAGE = {
	path: "/og.png",
	width: 1200,
	height: 630,
} as const;
