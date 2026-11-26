import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { accesoAdministrativo } from "../shared/auth.ts";

test("autenticación administrativa local", async t => {
  const cwd = process.cwd();
  const dir = await mkdtemp(join(tmpdir(), "pewen-auth-"));
  const env = process.env;
  process.chdir(dir);
  try {
    process.env = { ...env, NODE_ENV: "development", CF_ACCESS_ISSUER: "https://test.cloudflareaccess.com", CF_ACCESS_AUD: "test" };
    const peticion = (host: string, headers = {}) => new Request(`http://${host}/admin`, { headers: { host, ...headers } });
    const activar = () => writeFile(".dev.vars", 'DEV_AUTH_BYPASS="true"\n');
    await t.test("sin archivo ni variable no permite acceso", async () => {
      delete process.env.DEV_AUTH_BYPASS;
      assert.equal(await accesoAdministrativo(peticion("localhost")), false);
    });
    await t.test("el flag no permite hosts externos", async () => {
      await activar();
      assert.equal(await accesoAdministrativo(peticion("tienda.example")), false);
    });
    await t.test("permite ambos hosts de loopback y advierte", async t => {
      const log = t.mock.method(console, "warn", () => {});
      for (const host of ["localhost:3000", "127.0.0.1:3000"]) {
        assert.equal(await accesoAdministrativo(peticion(host)), true);
      }
      assert.equal(log.mock.callCount(), 2);
    });
    await t.test("una compilación de producción no permite la excepción", async () => {
      process.env = { ...process.env, NODE_ENV: "production" };
      assert.equal(await accesoAdministrativo(peticion("localhost")), false);
      process.env = { ...process.env, NODE_ENV: "development" };
    });
    await t.test("con el flag apagado un token inválido se rechaza", async () => {
      await writeFile(".dev.vars", 'DEV_AUTH_BYPASS="false"\n');
      assert.equal(await accesoAdministrativo(peticion("localhost", { "Cf-Access-Jwt-Assertion": "invalido" })), false);
    });
  } finally {
    process.env = env;
    process.chdir(cwd);
    await rm(join(dir, ".dev.vars"), { force: true });
    await rm(dir, { recursive: true });
  }
});
