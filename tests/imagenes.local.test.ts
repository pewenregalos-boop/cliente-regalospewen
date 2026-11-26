import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getPlatformProxy } from "wrangler";
import { z } from "zod";

const base = "http://127.0.0.1:3000";
const limite = 3 * 1024 * 1024;
async function subir(nombre: string, mime: string, bytes: Uint8Array<ArrayBuffer>, alt = "Prueba local") {
  const form = new FormData();
  form.set("archivo", new Blob([bytes], { type: mime }), nombre);
  form.set("alt", alt);
  return fetch(`${base}/api/admin/imagenes`, { method: "POST", body: form });
}

test("imágenes: HTTP y persistencia en D1 y R2 locales", async t => {
  const proxy = await getPlatformProxy<Env>({ remoteBindings: false });
  const { DB, IMAGENES } = proxy.env;
  const png = new Uint8Array(await readFile("public/regalos-pewen-logo-favicon/favicon/favicon-16.png"));
  try {
    for (const [nombre, mime, bytes] of [
      ["prueba.jpeg", "image/jpeg", new Uint8Array(await readFile("public/image/WhatsApp Image 2026-11-19 at 23.15.38.jpeg"))],
      ["prueba.png", "image/png", png],
      ["prueba.webp", "image/webp", new Uint8Array(await readFile("public/marca.webp"))],
      ["limite.png", "image/png", new Uint8Array([...png, ...new Uint8Array(limite - png.length)])],
    ] as const) {
      await t.test(nombre, async () => {
        const res = await subir(nombre, mime, bytes);
        assert.equal(res.status, 201, await res.clone().text());
        const { clave, id } = z.object({ clave: z.string(), id: z.number().int() }).parse(await res.json());
        assert.match(clave, /^[\da-f-]{36}\.(png|jpg|webp)$/);
        const url = `${base}/api/imagenes/${clave}`;
        try {
          const vista = await fetch(url);
          assert.equal(vista.status, 200);
          assert.equal(vista.headers.get("content-type"), mime);
          assert.deepEqual(new Uint8Array(await vista.arrayBuffer()), bytes);
          assert.equal((await IMAGENES.head(clave))?.size, bytes.length);
          assert.equal(await DB.prepare("SELECT id FROM imagen WHERE clave=?").bind(clave).first("id"), id);
          if (nombre === "prueba.png") {
            const slug = crypto.randomUUID();
            await DB.prepare("INSERT INTO categoria(titulo,slug,imagen_id) VALUES(?,?,?)").bind("Prueba local", slug, id).run();
            try {
              assert.equal((await fetch(`${base}/api/admin/imagenes/${clave}`, { method: "DELETE" })).status, 409);
            } finally {
              await DB.prepare("DELETE FROM categoria WHERE slug=?").bind(slug).run();
            }
          }
        } finally {
          assert.equal((await fetch(`${base}/api/admin/imagenes/${clave}`, { method: "DELETE" })).status, 204);
        }
        assert.equal((await fetch(url)).status, 404);
        assert.equal(await IMAGENES.head(clave), null);
        assert.equal(await DB.prepare("SELECT id FROM imagen WHERE clave=?").bind(clave).first(), null);
      });
    }
    await t.test("inválido, extensión falsa y un byte sobre el límite", async () => {
      assert.equal((await subir("texto.png", "image/png", new TextEncoder().encode("texto"))).status, 415);
      assert.equal((await subir("falsa.jpg", "image/png", png)).status, 415);
      const grande = new Uint8Array(limite + 1);
      grande.set(png);
      assert.equal((await subir("grande.png", "image/png", grande)).status, 413);
    });
    await t.test("un fallo de D1 no deja el objeto en R2", async () => {
      const token = crypto.randomUUID().replaceAll("-", "");
      const claves = async () => (await IMAGENES.list()).objects.map(objeto => objeto.key);
      const antes = await claves();
      await DB.exec(`CREATE TRIGGER prueba_${token} BEFORE INSERT ON imagen WHEN NEW.alt='${token}' BEGIN SELECT RAISE(ABORT,'fallo de prueba'); END;`);
      try {
        assert.equal((await subir("rollback.png", "image/png", png, token)).status, 500);
        assert.deepEqual(await claves(), antes);
      } finally {
        await DB.exec(`DROP TRIGGER prueba_${token}`);
      }
    });
  } finally {
    await proxy.dispose();
  }
});
