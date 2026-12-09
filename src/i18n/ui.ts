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
	"seo.ogImageAlt":
		"João Vitor Menezes Cortez, dev full stack, em letras em blocos azul e branco sobre fundo escuro.",
	"seo.jobTitle": "Desenvolvedor full stack",
	"a11y.skip": "Pular para o conteúdo",
	"a11y.newTab": "(abre em nova aba)",
	"hero.kicker": "Personagem · 01",
	"hero.class": "Dev Full Stack",
	"hero.seeking": "Buscando estágio ou trainee",
	"hero.meta": "Último ano de ADS · Formatura jul/2027",
	"hero.local": "Campo Mourão (PR) · Disponível para Maringá (PR) e remoto",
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
	"missoes.pausedTag": "Pausada",
	"missoes.result": "Resultado",
	"missoes.stack": "Stack",
	"missoes.repo": "Ver repositório",
	"missoes.lastCommit": "Último commit:",
	"missao.see": "Ver missão",
	"missao.doneTag": "Missão concluída",
	"missao.back": "Voltar para as missões",
	"missao.period": "Período",
	"missao.repo": "Repositório no GitHub",
	"missao.nav": "Outras missões",
	"missao.prev": "Missão anterior",
	"missao.next": "Próxima missão",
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
	"lore.more": "Lore completa",
	"footer.sobre": "Sobre mim",
	"footer.privacidade": "Privacidade",
	"footer.segredo": "Segredo",
	// Meikō responde ao que ninguém perguntou.
	"footer.pista":
		"Ninguém perguntou, mas: são sete, lá embaixo, e nenhum está na linha.",
	"footer.idioma": "Idioma",
	"sobre.title": "Sobre mim",
	"sobre.description":
		"Trajetória, formação e vínculos de João Vitor Menezes Cortez, dev full stack.",
	"sobre.lore": "[Sua lore completa: trajetória em primeira pessoa.]",
	"sobre.formacao": "Formação",
	"sobre.formacao.text":
		"Tecnólogo em Análise e Desenvolvimento de Sistemas no Centro Universitário Integrado, em Campo Mourão (PR), de fevereiro de 2025 a julho de 2027. Cursos complementares: Hardware, Montagem e Manutenção (CEBRAC, 2019 a 2020) e Aceleração de Carreiras (Centro Universitário Integrado, 2025).",
	"sobre.vinculos": "Vínculos",
	"sobre.vinculos.common": "Eventos e comunidade",
	"sobre.vinculos.text":
		"MVP agrícola em hackathon (agosto de 2025): em equipe multidisciplinar e sob prazo curto, uma solução para o agronegócio que integra o Google Earth Engine a recursos de IA para analisar a oferta e a demanda de safras. [Nome do evento e o seu papel no time.]",
	"sobre.idiomas": "Idiomas",
	"privacidade.title": "Privacidade",
	"privacidade.description":
		"Como o portfólio de João Vitor trata dados: sem cookies e sem coleta de dados pessoais.",
	"privacidade.updated": "Atualizada em dezembro de 2026",
	"privacidade.p1":
		"Este site não usa cookies, não tem formulário e não coleta dados pessoais de quem o visita.",
	"privacidade.p2":
		"As fontes são servidas pelo próprio site, sem serviços de terceiros. A hospedagem é da Vercel, que registra dados técnicos de acesso, como o endereço IP, para entregar as páginas e proteger o servidor.",
	"privacidade.analytics":
		"Para saber quantas pessoas visitam o site, uso o Vercel Web Analytics. Ele não usa cookies e não identifica quem visita: conta páginas vistas de forma agregada, com a página, o país, o navegador e de onde veio o acesso.",
	"privacidade.p3":
		"Os links para LinkedIn e GitHub levam a sites com políticas de privacidade próprias.",
	"privacidade.contact": "Dúvidas sobre privacidade:",
	"notFound.title": "Página não encontrada",
	"notFound.code": "Erro 404",
	"notFound.npc":
		"Toquei o sino três vezes. Nada respondeu. Essa página não existe em nenhum canto.",
	"notFound.back": "Voltar para a ficha",
	"notFound.back.common": "Página inicial",
} as const;

export const ui: Record<Lang, Record<keyof typeof pt, string>> = {
	pt,
	en: {
		"site.title": "João Vitor · Full Stack Dev",
		"site.description":
			"Portfolio of João Vitor Menezes Cortez, full stack developer in TypeScript, Node.js and React.",
		"seo.ogImageAlt":
			"João Vitor Menezes Cortez, full stack dev, in sky-blue and white block letters on a dark background.",
		"seo.jobTitle": "Full stack developer",
		"a11y.skip": "Skip to content",
		"a11y.newTab": "(opens in a new tab)",
		"hero.kicker": "Character · 01",
		"hero.class": "Full Stack Dev",
		"hero.seeking": "Looking for an internship or trainee role",
		"hero.meta":
			"Final year of Systems Analysis and Development · Graduating Jul/2027",
		"hero.local":
			"Campo Mourão, Brazil · Open to Maringá (PR) and remote roles",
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
		"missoes.pausedTag": "Paused",
		"missoes.result": "Result",
		"missoes.stack": "Stack",
		"missoes.repo": "See repository",
		"missoes.lastCommit": "Last commit:",
		"missao.see": "See quest",
		"missao.doneTag": "Completed quest",
		"missao.back": "Back to quests",
		"missao.period": "Period",
		"missao.repo": "Repository on GitHub",
		"missao.nav": "Other quests",
		"missao.prev": "Previous quest",
		"missao.next": "Next quest",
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
		"lore.more": "Full lore",
		"footer.sobre": "About me",
		"footer.privacidade": "Privacy",
		"footer.segredo": "Secret",
		"footer.pista":
			"Nobody asked, but: there are seven, down below, and none of them is in line.",
		"footer.idioma": "Language",
		"sobre.title": "About me",
		"sobre.description":
			"Background, education and community of João Vitor Menezes Cortez, full stack dev.",
		"sobre.lore": "[Your full lore: your story in the first person.]",
		"sobre.formacao": "Education",
		"sobre.formacao.text":
			"Associate degree in Systems Analysis and Development at Centro Universitário Integrado, in Campo Mourão, Brazil, from February 2025 to July 2027. Complementary courses: Hardware, Assembly and Maintenance (CEBRAC, 2019 to 2020) and Career Acceleration (Centro Universitário Integrado, 2025).",
		"sobre.vinculos": "Bonds",
		"sobre.vinculos.common": "Events and community",
		"sobre.vinculos.text":
			"Agricultural MVP at a hackathon (August 2025): on a multidisciplinary team and a tight deadline, a solution for agribusiness that connects Google Earth Engine to AI to analyze crop supply and demand. [Event name and your role on the team.]",
		"sobre.idiomas": "Languages",
		"privacidade.title": "Privacy",
		"privacidade.description":
			"How João Vitor's portfolio handles data: no cookies and no personal data collected.",
		"privacidade.updated": "Updated in December 2026",
		"privacidade.p1":
			"This site uses no cookies, has no forms and collects no personal data from visitors.",
		"privacidade.p2":
			"Fonts are served by the site itself, with no third-party services. Hosting is by Vercel, which logs technical access data, such as the IP address, to deliver pages and protect the server.",
		"privacidade.analytics":
			"To know how many people visit the site, I use Vercel Web Analytics. It uses no cookies and does not identify visitors: it counts page views in aggregate, with the page, country, browser and where the visit came from.",
		"privacidade.p3":
			"The LinkedIn and GitHub links lead to sites with their own privacy policies.",
		"privacidade.contact": "Privacy questions:",
		"notFound.title": "Page not found",
		"notFound.code": "Error 404",
		"notFound.npc":
			"I rang the bell three times. Nothing answered. This page doesn't exist in any corner.",
		"notFound.back": "Back to the character sheet",
		"notFound.back.common": "Home page",
	},
};
