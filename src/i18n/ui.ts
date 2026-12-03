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
	"a11y.skip": "Pular para o conteúdo",
	"a11y.newTab": "(abre em nova aba)",
	"hero.kicker": "Personagem · 01",
	"hero.class": "Dev Full Stack",
	"hero.seeking": "Buscando estágio ou trainee",
	"hero.meta": "Último ano de ADS · Campo Mourão (PR) · Formatura jul/2027",
	"hero.ctaProjects": "Ver projetos",
	"hero.ctaCv": "Baixar currículo (PDF)",
	"nav.label": "Seções",
	"nav.missoes": "Missões",
	"nav.missoes.common": "Projetos",
	"nav.equipamento": "Equipamento",
	"nav.equipamento.common": "Stack",
	"nav.lore": "Lore",
	"nav.lore.common": "Sobre mim",
	"nav.recrutar": "Recrutar",
	"nav.recrutar.common": "Contato",
	"missoes.done": "Missões concluídas",
	"missoes.active": "Missões em curso",
	"missoes.activeTag": "Em curso",
	"missoes.result": "Resultado",
	"missoes.stack": "Stack",
	"missoes.repo": "Ver repositório",
	"missao.see": "Ver missão",
	"missao.doneTag": "Missão concluída",
	"missao.back": "Voltar para as missões",
	"missao.period": "Período",
	"missao.repo": "Repositório no GitHub",
	"etapas.feito": "Feito",
	"etapas.agora": "Agora",
	"etapas.proximo": "Próximo",
	"equip.linguagem": "Linguagem",
	"equip.backend": "Back-end",
	"equip.frontend": "Front-end",
	"equip.banco": "Banco",
	"equip.infra": "Infra",
	"equip.treino": "Em treino",
	"lore.text":
		"Estudante de Análise e Desenvolvimento de Sistemas no Centro Universitário Integrado, em Campo Mourão (PR). Formatura em julho de 2027. [Uma frase sua sobre o que te move.]",
	"lore.langs": "Português, nativo · Inglês, intermediário",
	"recrutar.title": "Recrutar para a party",
	"recrutar.email": "E-mail",
	"recrutar.cv": "Currículo (PDF)",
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
		"a11y.skip": "Skip to content",
		"a11y.newTab": "(opens in a new tab)",
		"hero.kicker": "Character · 01",
		"hero.class": "Full Stack Dev",
		"hero.seeking": "Looking for an internship or trainee role",
		"hero.meta":
			"Final year of Systems Analysis and Development · Campo Mourão, Brazil · Graduating Jul/2027",
		"hero.ctaProjects": "See projects",
		"hero.ctaCv": "Download résumé (PDF)",
		"nav.label": "Sections",
		"nav.missoes": "Quests",
		"nav.missoes.common": "Projects",
		"nav.equipamento": "Equipment",
		"nav.equipamento.common": "Stack",
		"nav.lore": "Lore",
		"nav.lore.common": "About me",
		"nav.recrutar": "Recruit",
		"nav.recrutar.common": "Contact",
		"missoes.done": "Completed quests",
		"missoes.active": "Active quests",
		"missoes.activeTag": "Active",
		"missoes.result": "Result",
		"missoes.stack": "Stack",
		"missoes.repo": "See repository",
		"missao.see": "See quest",
		"missao.doneTag": "Completed quest",
		"missao.back": "Back to quests",
		"missao.period": "Period",
		"missao.repo": "Repository on GitHub",
		"etapas.feito": "Done",
		"etapas.agora": "Now",
		"etapas.proximo": "Next",
		"equip.linguagem": "Language",
		"equip.backend": "Back end",
		"equip.frontend": "Front end",
		"equip.banco": "Database",
		"equip.infra": "Infra",
		"equip.treino": "In training",
		"lore.text":
			"Systems Analysis and Development student at Centro Universitário Integrado, in Campo Mourão, Brazil. Graduating in July 2027. [One sentence of yours about what drives you.]",
		"lore.langs": "Portuguese, native · English, intermediate",
		"recrutar.title": "Recruit to the party",
		"recrutar.email": "Email",
		"recrutar.cv": "Résumé (PDF)",
	},
};
