import { expect, test, type Page } from "@playwright/test";

const style = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      weight: s.fontWeight,
      tracking: parseFloat(s.letterSpacing) / parseFloat(s.fontSize),
      numeric: s.fontVariantNumeric,
      family: s.fontFamily,
      size: s.fontSize,
      radius: s.borderTopLeftRadius,
      border: s.borderTopWidth,
      shadow: s.boxShadow,
    };
  });

/** Todas las miniaturas visibles de un contenedor son cuadradas. */
async function squares(page: Page, scope: string) {
  const sizes = await page.locator(`${scope} .aspect-square`).evaluateAll((els) =>
    els.map((el) => [el.clientWidth, el.clientHeight]).filter(([w]) => w > 0),
  );
  expect(sizes.length, scope).toBeGreaterThan(0);
  for (const [w, h] of sizes) expect(Math.abs(w - h), `${scope}: ${w}x${h}`).toBeLessThanOrEqual(1);
}

test("tipografía, cajas sin borde e imágenes cuadradas", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  const shot = (name: string) =>
    page.screenshot({ path: `test-results/shots/${test.info().project.name}-${name}.png`, caret: "initial" });

  await page.goto("/catalogo");
  await page.evaluate(() => document.fonts.ready);
  // Títulos en Poppins y menús/botones en DM Sans se descargan; el cuerpo declara Inter.
  const loaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family));
  expect(loaded).toEqual(expect.arrayContaining(["Poppins", "DM Sans"]));

  const body = await style(page, "body");
  expect(body.family).toContain("Inter");
  expect(body.weight).toBe("400");
  const heading = await style(page, "h1");
  expect(heading.family).toContain("Poppins");
  expect(heading.weight).toBe("700");
  expect(heading.tracking).toBeCloseTo(-0.025, 3);

  // Título y precio de la tarjeta comparten fuente, peso y tamaño.
  const title = await style(page, "#catalogo li h3");
  const price = await style(page, "#catalogo li span.inline-block");
  expect(title.family).toContain("Inter");
  expect(title.weight).toBe("600");
  expect(price.family).toBe(title.family);
  expect(price.weight).toBe(title.weight);
  expect(price.size).toBe(title.size);
  expect(price.numeric).toBe("tabular-nums");
  expect((await style(page, "#catalogo li p.text-muted")).family).toContain("DM Sans");

  // Cajas sin borde, con esquinas de 8 px y una sombra suave.
  const card = await style(page, "#catalogo li");
  expect(card.border).toBe("0px");
  expect(card.radius).toBe("8px");
  expect(card.shadow).not.toBe("none");
  const search = await style(page, "input[type=search]");
  expect(search.border).toBe("0px");
  expect(search.radius).toBe("8px");

  await page.waitForTimeout(600); // fin de la animación de disposición
  await squares(page, "#catalogo");
  await page.locator("#catalogo").scrollIntoViewIfNeeded();
  await shot("catalog");

  await page.getByRole("button", { name: "Agregar Banana" }).click();
  await page.getByRole("button", { name: "Ver Carrito" }).click();
  await squares(page, "[role=dialog]");
  await shot("cart");
  await page.keyboard.press("Escape");

  await page.goto("/producto/banana");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await squares(page, "main");

  await page.goto("/login");
  await shot("login");
  await page.getByRole("button", { name: "Entrar como Admin" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await page.goto("/dashboard?tab=products");
  await expect(page.getByTestId("admin-product").first()).toBeVisible();
  await squares(page, "main");
  await shot("dashboard");
  expect(errors).toEqual([]);
});
