/**
 * Figura de Lichtenberg: um raio ramificado gerado no build.
 * A seed é fixa, então o desenho é sempre o mesmo e não precisa de JS no cliente.
 */

export interface Ramos {
	/** Um `d` de <path> por profundidade: o tronco é o 0. */
	porProfundidade: string[];
	largura: number;
	altura: number;
}

interface Opcoes {
	seed?: number;
	largura?: number;
	altura?: number;
	profundidadeMaxima?: number;
	/** Teto de segmentos, para o SVG continuar leve. */
	maxSegmentos?: number;
}

/** PRNG pequeno e determinístico (mulberry32). */
function criarAleatorio(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const arredondar = (n: number) => Math.round(n * 10) / 10;

export function gerarLichtenberg({
	seed = 7,
	largura = 300,
	altura = 1000,
	profundidadeMaxima = 5,
	maxSegmentos = 700,
}: Opcoes = {}): Ramos {
	const aleatorio = criarAleatorio(seed);
	const entre = (min: number, max: number) => min + aleatorio() * (max - min);
	const caminhos: string[][] = Array.from(
		{ length: profundidadeMaxima + 1 },
		() => [],
	);
	let segmentos = 0;

	// Fila em vez de recursão: o tronco cresce primeiro e os ramos depois.
	const fila = [
		{ x: largura * 0.4, y: -10, angulo: Math.PI / 2, profundidade: 0 },
	];

	while (fila.length > 0 && segmentos < maxSegmentos) {
		const ramo = fila.shift();
		if (!ramo) break;
		let { x, y } = ramo;
		// O rumo deriva devagar; cada segmento desvia forte dele (o zigue-zague).
		let rumo = ramo.angulo;
		const { profundidade } = ramo;
		const passos =
			profundidade === 0 ? 80 : Math.round(entre(8, 26) / profundidade ** 0.5);
		const pontos = [`M${arredondar(x)} ${arredondar(y)}`];

		for (let i = 0; i < passos && segmentos < maxSegmentos; i++) {
			rumo += entre(-0.1, 0.1);
			if (profundidade === 0) rumo += (Math.PI / 2 - rumo) * 0.1;
			const angulo = rumo + entre(-0.75, 0.75);
			const passo = entre(9, 20) / (1 + profundidade * 0.2);
			x += Math.cos(angulo) * passo;
			y += Math.sin(angulo) * passo;
			if (x < 0 || x > largura || y > altura) break;
			pontos.push(`L${arredondar(x)} ${arredondar(y)}`);
			segmentos++;

			const chanceDeRamo =
				profundidade === 0 ? 0.26 : 0.16 * 0.7 ** profundidade;
			if (profundidade < profundidadeMaxima && aleatorio() < chanceDeRamo) {
				const lado = aleatorio() < 0.5 ? -1 : 1;
				fila.push({
					x,
					y,
					angulo: rumo + lado * entre(0.45, 1.1),
					profundidade: profundidade + 1,
				});
			}
		}

		if (pontos.length > 1) caminhos[profundidade]?.push(pontos.join(""));
	}

	return {
		porProfundidade: caminhos.map((c) => c.join("")),
		largura,
		altura,
	};
}
