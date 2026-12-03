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

/** Imagem padrão de Open Graph, em public/. */
export const OG_IMAGE = {
	path: "/og.png",
	width: 1200,
	height: 630,
} as const;
