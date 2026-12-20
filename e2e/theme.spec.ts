import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Base blanca y negra; detalles en tres azules (claro, medio y oscuro) y un azul casi negro para la barra y el pie.
const rgb = { dark: "rgb(30, 58, 138)", mid: "rgb(29, 78, 216)", navy: "rgb(11, 26, 61)", white: "rgb(255, 255, 255)" };

/** Colores pintados que no son neutros ni azules de la marca (ni los de estado: rojo, amarillo y verde). */
const strayColors = (page: Page) =>
  page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const stray = new Set<string>();
    const check = (value: string, where: Element) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = value;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      const max = Math.max(r, g, b), chroma = max - Math.min(r, g, b);
      if (a < 20 || chroma < 40) return;
      const hue = ((max === r ? (g - b) / chroma : max === g ? 2 + (b - r) / chroma : 4 + (r - g) / chroma) * 60 + 360) % 360;
      // Azules de la marca; rojo (error y pedido nuevo), amarillo/ámbar (en proceso) y verde (completado).
      const blue = hue > 185 && hue < 260, error = hue < 10 || hue > 355, sun = hue > 25 && hue < 56, green = hue > 120 && hue < 160;
      if (!blue && !green && !error && !sun) stray.add(`${value} en <${where.tagName.toLowerCase()} class="${where.getAttribute("class")}">`);
    };
    for (const el of document.querySelectorAll("body, body *")) {
      if (el.closest("nextjs-portal") || !el.getClientRects().length) continue;
      const s = getComputedStyle(el);
      check(s.color, el);
      check(s.backgroundColor, el);
      if (parseFloat(s.borderTopWidth)) check(s.borderTopColor, el);
      if (el instanceof SVGElement) for (const v of [s.fill, s.stroke]) if (v !== "none") check(v, el);
    }
    return [...stray];
  });

async function audit(page: Page, name: string) {
  await page.waitForTimeout(700); // que terminen las transiciones antes de medir
  const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  const low = violations.flatMap((v) => v.nodes.map((n) => `${n.target.join(" ")}: ${n.any[0]?.message}`));
  expect.soft(low, `contraste en ${name}`).toEqual([]);
  expect.soft(await strayColors(page), `colores fuera de paleta en ${name}`).toEqual([]);
  await page.screenshot({ path: `test-results/theme/${test.info().project.name}-${name}.png`, caret: "initial" });

}

test("paleta de blanco, negro y tres azules, con contraste AA", async ({ page, isMobile }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  // El aviso de movimiento reducido lo provoca esta misma prueba al emularlo.
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && !m.text().includes("Reduced Motion enabled") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });

  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("background-color", rgb.white);
  await expect(page.locator("header")).toHaveCSS("background-color", rgb.navy);
  await expect(page.locator("footer")).toHaveCSS("background-color", rgb.navy);
  if (isMobile) for (const name of ["Sobre Nosotros", "Preguntas frecuentes", "Contacto"]) await page.getByRole("button", { name, exact: true }).click();
  await audit(page, "home");
  for (const toggle of await page.locator("main button[aria-expanded]:visible:not(h2 button)").all()) await toggle.click();
  await audit(page, "accordions");
  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await audit(page, "form-errors");

  await page.goto("/catalogo");
  await audit(page, "catalog");
  const add = page.getByRole("button", { name: "Agregar Asado de tira" });
  await expect(add).toHaveCSS("background-color", rgb.dark);
  await add.click();
  await add.click();
  await page.mouse.move(0, 0);
  const bar = page.getByRole("complementary", { name: "Resumen del carrito" });
  await expect(bar.getByRole("button", { name: "Ver Carrito" })).toHaveCSS("background-color", rgb.mid);
  if (isMobile) {
    const nav = page.getByRole("navigation", { name: "Accesos rápidos" });
    await expect(nav).toHaveCSS("backdrop-filter", /blur/);
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await audit(page, "menu");
    await page.keyboard.press("Escape");
  }
  await audit(page, "cart-bar");

  await bar.getByRole("button", { name: "Ver Carrito" }).click();
  const cart = page.getByRole("dialog", { name: /^Pedido SD-\d+$/ });
  const finish = cart.getByRole("button", { name: "Finalizar Pedido" });
  await expect(finish).toHaveCSS("background-color", rgb.mid);
  await finish.click();
  await audit(page, "cart-drawer");
  await cart.getByLabel("Nombre").fill("Prueba Color");
  await cart.getByLabel("Teléfono").fill("099 444 444");
  await cart.getByLabel("Dirección").fill("Calle Color 1");
  await finish.click();
  await audit(page, "order-confirmed");
  await page.keyboard.press("Escape");

  await page.goto("/pedidos");
  await audit(page, "orders");

  await page.goto("/login");
  const submit = page.getByRole("dialog", { name: "Iniciar sesión" }).getByRole("button", { name: "Iniciar Sesión" });
  await expect(submit).toHaveCSS("background-color", rgb.mid);
  await submit.click();
  await audit(page, "login");
  await page.getByRole("button", { name: "Entrar como Admin" }).click();
  await expect(page).toHaveURL(/dashboard/);

  for (const tab of ["products", "users", "orders", "pipeline", "fleet", "wholesale", "tiers", "reports", "settings", "brand"]) {
    await page.goto(`/dashboard?tab=${tab}`);
    await expect(page.getByRole("heading", { name: /Panel de administración/ })).toBeAttached();
    await audit(page, `admin-${tab}`);
    if (tab === "settings") await expect(page.getByRole("button", { name: "Guardar Cambios" })).toHaveCSS("background-color", rgb.dark);
  }
  await page.goto("/dashboard?tab=products");
  await page.getByRole("button", { name: "Nuevo Producto" }).click();
  await page.getByRole("button", { name: "Crear producto" }).click();
  await audit(page, "product-form");

  expect(errors).toEqual([]);
});
