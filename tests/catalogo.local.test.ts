import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright-core";
import { api, subirImagenLocal } from "./crud-local.ts";

test("catálogo público: búsqueda por categoría, resultados y ficha por ID", async () => {
  const browser = await chromium.launch({ channel: process.env.NAVEGADOR_PRUEBAS || "msedge" });
  const base = "http://127.0.0.1:3000";
  const token = crypto.randomUUID();
  const categoria = await api("categorias", "POST", { titulo: `Categoría ${token}` }, 201);
  const otra = await api("categorias", "POST", { titulo: `Otra ${token}` }, 201);
  const bajas: string[] = [];
  try {
    const imagen = await subirImagenLocal();
    const titulo = `Piñón personalizado ${token}`;
    for (const [categoria_id, nombre, estado] of [
      [categoria.id, titulo, "publicado"],
      [otra.id, `Piñón externo ${token}`, "agotado"],
      [categoria.id, `Piñón borrador ${token}`, "borrador"],
    ] as const) {
      const p = await api("productos", "POST", {
        categoria_id, titulo: nombre, estado, imagenes: nombre === titulo ? [imagen.id] : [],
      }, 201);
      bajas.push(`productos/${p.id}`);
    }

    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const categoriaUrl = `${base}/catalogo/${categoria.slug}`;
    assert.equal((await page.request.get(categoriaUrl)).status(), 200);
    await page.goto(`${base}/catalogo`, { waitUntil: "networkidle" });
    await page.getByRole("link", { name: `Ver categoría ${categoria.titulo}` }).click();
    await page.getByRole("searchbox", { name: "Buscar en esta categoría" }).fill(`pinon ${token}`);
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await page.getByRole("heading", { name: titulo }).waitFor();
    assert.equal(new URL(page.url()).searchParams.get("q"), `pinon ${token}`);
    assert.equal(await page.locator(".catalogo-lista li").count(), 1);
    await page.getByRole("link", { name: `Ver detalle de ${titulo}` }).click();
    await page.getByRole("heading", { level: 1, name: titulo }).waitFor();
    assert.equal(new URL(page.url()).pathname, `/catalogo/busqueda/detalle/${bajas[0].split("/")[1]}`);
    const foto = page.locator(".catalogo-galeria img");
    assert.equal(await foto.getAttribute("src"), `/api/imagenes/${imagen.clave}`);
    assert.equal(await foto.getAttribute("alt"), "");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    await page.getByRole("link", { name: /Buscar productos/ }).click();
    await page.getByRole("searchbox").fill(`PINON ${token}`);
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await page.getByText("Agotado", { exact: false }).waitFor();
    assert.equal(await page.locator(".catalogo-lista li").count(), 2);
    await page.getByRole("searchbox").fill(`Sin resultado ${token}`);
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await page.getByText(/No encontramos productos/).waitFor();
    assert.equal((await page.request.get(`${base}/catalogo/busqueda/detalle/${bajas[2].split("/")[1]}`)).status(), 404);
    assert.equal((await page.request.get(`${base}/catalogo/busqueda/detalle/no-valido`)).status(), 404);

    await page.setViewportSize({ width: 1440, height: 900 });
    for (const ruta of ["/catalogo", `/catalogo/${categoria.slug}`, "/catalogo/busqueda", `/catalogo/busqueda/detalle/${bajas[0].split("/")[1]}`]) {
      assert.equal((await page.goto(base + ruta))?.status(), 200);
      const menu = page.getByRole("navigation", { name: "Secciones" });
      await menu.waitFor();
      assert.equal(await menu.locator('[aria-current="location"]').getAttribute("href"), "/catalogo");
    }
  } finally {
    try {
      for (const ruta of bajas) await api(ruta, "DELETE", undefined, 204);
      await api(`categorias/${otra.id}`, "DELETE", undefined, 204);
      await api(`categorias/${categoria.id}`, "DELETE", undefined, 204);
    } finally { await browser.close(); }
  }
});
