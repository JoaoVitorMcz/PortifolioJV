import { expect, test } from "@playwright/test";

test("menu por teclado leva a cada seção", async ({ page }) => {
	await page.goto("/");
	for (const secao of ["missoes", "equipamento", "lore", "recrutar"]) {
		const link = page.locator(`.menu a[href="#${secao}"]`);
		// Chega ao link só com Tab, como quem navega por teclado.
		for (let i = 0; i < 20; i++) {
			if (await link.evaluate((el) => el === document.activeElement)) break;
			await page.keyboard.press("Tab");
		}
		await expect(link).toBeFocused();
		await page.keyboard.press("Enter");
		await expect(page).toHaveURL(new RegExp(`#${secao}$`));
		await expect(page.locator(`#${secao}`)).toBeInViewport();
	}
});

test("botões do hero funcionam", async ({ page, request }) => {
	await page.goto("/");
	await page.getByRole("link", { name: "Ver projetos" }).click();
	await expect(page).toHaveURL(/#missoes$/);
	await expect(page.locator("#missoes")).toBeInViewport();

	const cv = page.getByRole("link", { name: "Baixar currículo (PDF)" });
	const resposta = await request.get((await cv.getAttribute("href")) ?? "");
	expect(resposta.ok()).toBe(true);
	expect(resposta.headers()["content-type"]).toContain("pdf");
});

test("troca de idioma mantém a página", async ({ page }) => {
	await page.goto("/sobre/");
	await page
		.getByRole("navigation", { name: "Idioma" })
		.getByRole("link")
		.click();
	await expect(page).toHaveURL(/\/en\/sobre\/$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "en");

	await page
		.getByRole("navigation", { name: "Language" })
		.getByRole("link")
		.click();
	await expect(page).toHaveURL(/\/sobre\/$/);
	await expect(page).not.toHaveURL(/\/en\//);
});

test("porta secreta leva à página do Jon", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("link", { name: "Segredo" }).click();
	await expect(page).toHaveURL(/\/02\/$/);
	await expect(
		page.getByRole("heading", { level: 1, name: "Personagem 02: Jon" }),
	).toBeVisible();
});

test("o 01 do hero vira 02 e também é uma porta", async ({ page }) => {
	await page.goto("/en/");
	const kicker = page.locator(".kicker a");
	await expect(kicker).toHaveText(/^character · 01$/i, { useInnerText: true });
	await kicker.focus();
	await expect(kicker).toHaveText(/^character · 02$/i, { useInnerText: true });
	await kicker.press("Enter");
	await expect(page).toHaveURL(/\/02\/$/);
});

test("o endereço antigo da página secreta redireciona", async ({ page }) => {
	await page.goto("/persona/");
	await expect(page).toHaveURL(/\/02\/$/);
});

for (const largura of [375, 768, 1228, 1440]) {
	test(`hover no menu não mexe no layout (${largura}px)`, async ({ page }) => {
		await page.setViewportSize({ width: largura, height: 800 });
		await page.goto("/");
		const caixa = () =>
			page.evaluate(() => {
				const r = (s: string) =>
					(({ x, y, width, height }) => ({ x, y: y + scrollY, width, height }))(
						document.querySelector(s)?.getBoundingClientRect() ?? new DOMRect(),
					);
				return { menu: r(".menu"), hero: r(".hero") };
			});
		const antes = await caixa();
		for (const link of await page.locator(".menu a").all()) {
			await link.hover();
			expect(await caixa()).toEqual(antes);
		}
	});
}
