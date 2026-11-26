import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright-core";
import { getPlatformProxy } from "wrangler";

test("panel móvil: crear, editar, recuperar un fallo y borrar con confirmación", async () => {
  const browser = await chromium.launch({ channel: process.env.NAVEGADOR_PRUEBAS || "msedge", headless: true });
  const proxy = await getPlatformProxy<Env>({ remoteBindings: false });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const boton = (name: string) => page.getByRole("button", { name, exact: true });
  const id = crypto.randomUUID();
  const titulo = (tipo: string) => `Prueba ${tipo} ${id}`;
  const registro = (nombre: string) => page.locator(".registros li").filter({ hasText: nombre });
  const png = "public/regalos-pewen-logo-favicon/favicon/favicon-16.png";
  async function guardar() {
    await boton("Guardar").click();
    await page.getByText("Cambios guardados.", { exact: true }).waitFor();
  }
  async function inventario() {
    return {
      filas: (await proxy.env.DB.prepare("SELECT clave FROM imagen ORDER BY clave").all()).results,
      objetos: (await proxy.env.IMAGENES.list()).objects.map(o => o.key),
    };
  }
  try {
    await page.goto("http://127.0.0.1:3000/admin");
    const inicial = await inventario();
    for (const [seccion, tipo] of [["Categorías", "categoría"], ["Productos", "producto"], ["Noticias", "noticia"]]) {
      await boton(seccion).click();
      await boton(`Crear ${tipo}`).click();
      await page.getByLabel("Título", { exact: true }).fill(titulo(tipo));
      if (tipo === "producto") {
        await page.getByRole("combobox", { name: "Categoría", exact: true }).selectOption({ label: titulo("categoría") + " editada" });
        await page.getByLabel("Precio en pesos chilenos").fill("5500");
      }
      if (tipo === "noticia") {
        await page.getByLabel("Resumen para la lista de noticias").fill("Un resumen breve");
        await page.getByLabel("Contenido completo").fill("# Desde el taller\n\n**Pewen**");
      }
      const archivo = page.locator("input[type=file]");
      await archivo.setInputFiles(png);
      await page.getByLabel("Texto alternativo de la foto 1").fill("Una imagen del taller");
      if (tipo === "producto") {
        const antes = await inventario();
        await archivo.setInputFiles({ name: "prueba.png", mimeType: "image/png", buffer: Buffer.from("no es una foto") });
        await boton("Guardar").click();
        await page.getByRole("alert").filter({ hasText: "contenido" }).waitFor();
        assert.equal(await page.getByLabel("Título", { exact: true }).inputValue(), titulo(tipo));
        assert.deepEqual(await inventario(), antes);
        await boton("Quitar foto").nth(1).click();
        await archivo.setInputFiles("public/marca.webp");
        await page.getByLabel("Texto alternativo de la foto 2").fill("Marca del taller");
        await boton("Usar como portada").click();
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await guardar();
      await registro(titulo(tipo)).getByRole("button", { name: "Editar" }).click();
      if (tipo === "producto") assert.equal(await page.getByLabel("Texto alternativo de la foto 1").inputValue(), "Marca del taller");
      if (tipo === "noticia") assert.equal(await page.getByLabel("Contenido completo").inputValue(), "# Desde el taller\n\n**Pewen**");
      await page.getByLabel("Título", { exact: true }).fill(titulo(tipo) + " editada");
      await page.getByLabel("Texto alternativo de la foto 1").fill("Descripción actualizada");
      if (tipo !== "categoría") await page.getByRole("combobox", { name: "Estado", exact: true }).selectOption("publicado");
      await guardar();
    }
    for (const [seccion, tipo] of [["Noticias", "noticia"], ["Productos", "producto"], ["Categorías", "categoría"]]) {
      await boton(seccion).click();
      const fila = registro(titulo(tipo));
      await fila.getByRole("button", { name: "Borrar", exact: true }).click();
      await boton("No, conservar").click();
      await fila.getByRole("button", { name: "Borrar", exact: true }).click();
      await boton("Sí, borrar").click();
      await page.getByText("Registro borrado.", { exact: true }).waitFor();
      await fila.waitFor({ state: "detached" });
    }
    assert.deepEqual(await inventario(), inicial);
  } finally {
    await browser.close();
    await proxy.dispose();
  }
});
