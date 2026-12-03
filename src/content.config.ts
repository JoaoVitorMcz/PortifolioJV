import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Etapas concretas de uma missão em curso. Nunca porcentagem. */
const etapas = z.object({
	feito: z.string(),
	agora: z.string(),
	proximo: z.string(),
});

const missoes = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/missoes" }),
	schema: z
		.object({
			titulo: z.string(),
			status: z.enum(["concluida", "em-curso"]),
			/** Ordem de exibição dentro do grupo (1 vem primeiro). */
			ordem: z.number().int().positive(),
			/** O que é, em uma frase. */
			resumo: z.string(),
			/** Resultado concreto em uma frase. */
			resultado: z.string().optional(),
			/** Quando a missão aconteceu, por exemplo "mar/2025 a jun/2025". */
			periodo: z.string().optional(),
			stack: z.array(z.string()).min(1),
			repo: z.url(),
			etapas: etapas.optional(),
		})
		.refine((m) => m.status === "concluida" || m.etapas, {
			message: "Missão em curso precisa de etapas (feito, agora, próximo).",
			path: ["etapas"],
		}),
});

export const collections = { missoes };
