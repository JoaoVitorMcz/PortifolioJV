/*
 * Última atividade dos repositórios, buscada só no build (nada roda no
 * navegador do visitante). Com GITHUB_TOKEN no ambiente o limite da API sobe;
 * sem ele, 60 pedidos por hora bastam para as poucas missões em curso.
 */

/** Missão em curso sem commit há mais que isso sai da lista. */
export const DIAS_SEM_COMMIT = 60;

const cache = new Map<string, Promise<Date | null>>();

/**
 * Data do último commit do branch padrão. Devolve `null` se a API falhar:
 * nesse caso a missão continua aparecendo, só sem a data.
 */
export function ultimoCommit(repoUrl: string): Promise<Date | null> {
	let pedido = cache.get(repoUrl);
	if (!pedido) {
		pedido = buscar(repoUrl);
		cache.set(repoUrl, pedido);
	}
	return pedido;
}

async function buscar(repoUrl: string): Promise<Date | null> {
	const caminho = new URL(repoUrl).pathname.replace(/^\/|\/$/g, "");
	const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
	try {
		const resposta = await fetch(
			`https://api.github.com/repos/${caminho}/commits?per_page=1`,
			{
				headers: {
					Accept: "application/vnd.github+json",
					...(token && { Authorization: `Bearer ${token}` }),
				},
				signal: AbortSignal.timeout(10_000),
			},
		);
		if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
		const [commit] = (await resposta.json()) as {
			commit: { committer: { date: string } };
		}[];
		return commit ? new Date(commit.commit.committer.date) : null;
	} catch (erro) {
		console.warn(`[github] sem data do último commit de ${caminho}:`, erro);
		return null;
	}
}

/** Parada demais? Sem data conhecida, não: na dúvida a missão fica. */
export function estaParada(data: Date | null, agora = new Date()): boolean {
	if (!data) return false;
	const dias = (agora.getTime() - data.getTime()) / 86_400_000;
	return dias > DIAS_SEM_COMMIT;
}
