import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import type { getPlatformProxy } from "wrangler";
export async function api(ruta: string, metodo = "GET", datos?: unknown, estado = 200) {
  const respuesta = await fetch(`http://127.0.0.1:3000/api/admin/${ruta}`, {
    method: metodo, headers: { "Content-Type": "application/json" },
    body: datos === undefined ? undefined : JSON.stringify(datos),
  });
  const texto = await respuesta.text();
  assert.equal(respuesta.status, estado, `${metodo} ${ruta}: ${texto}`);
  return texto ? JSON.parse(texto) : undefined;
}

export async function subirImagenLocal() {
  const form = new FormData();
  form.set("archivo", new Blob([new Uint8Array(await readFile("public/marca.webp"))], { type: "image/webp" }), "marca.webp");
  const r = await fetch("http://127.0.0.1:3000/api/admin/imagenes", { method: "POST", body: form });
  assert.equal(r.status, 201);
  return await r.json() as { id: number; clave: string };
}
export async function comprobarImagen(env: Awaited<ReturnType<typeof getPlatformProxy<Env>>>["env"], clave: string, existe: boolean) {
  assert.equal(Boolean(await env.DB.prepare("SELECT id FROM imagen WHERE clave=?").bind(clave).first()), existe, `D1: ${clave}`);
  assert.equal(Boolean(await env.IMAGENES.head(clave)), existe, `R2: ${clave}`);
}
