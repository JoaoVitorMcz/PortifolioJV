import { defineConfig } from "@playwright/test";

// Testa o build estático (rode `npm run build` antes).
// Usa o Chrome instalado na máquina e no runner do GitHub: sem baixar navegador.
export default defineConfig({
	testDir: "e2e",
	forbidOnly: !!process.env.CI,
	reporter: process.env.CI ? "github" : "list",
	use: {
		baseURL: "http://localhost:4321",
		channel: "chrome",
		// Sem animação: o teste olha o resultado, não a coreografia.
		reducedMotion: "reduce",
	},
	webServer: {
		command: "npx astro preview --port 4321",
		url: "http://localhost:4321",
		reuseExistingServer: !process.env.CI,
	},
});
