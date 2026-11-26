import { createRemoteJWKSet, jwtVerify } from "jose";

let claves: { issuer: string; jwks: ReturnType<typeof createRemoteJWKSet> } | undefined;

async function excepcionLocal(request: Request): Promise<boolean> {
  if (process.env.NODE_ENV !== "development") return false;
  const local = /^(?:localhost|127\.0\.0\.1)(?::[0-9]+)?$/;
  if (!local.test(new URL(request.url).host) || !local.test(request.headers.get("host") ?? "")) return false;
  const origin = request.headers.get("origin");
  if (origin && origin !== `${new URL(request.url).protocol}//${request.headers.get("host")}`) return false;
  // Lee únicamente el archivo local: una variable heredada del sistema no habilita la excepción.
  try {
    const { readFile } = await import("node:fs/promises");
    const { parseEnv } = await import("node:util");
    if (parseEnv(await readFile(".dev.vars", "utf8")).DEV_AUTH_BYPASS !== "true") return false;
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
      console.warn("admin: no se pudo leer la configuración local");
    }
    return false;
  }
  console.warn("admin: excepción de autenticación local activa");
  return true;
}

export async function accesoAdministrativo(request: Request): Promise<boolean> {
  if (await excepcionLocal(request)) return true;
  const { headers } = request;
  const token = headers.get("Cf-Access-Jwt-Assertion");
  const issuer = process.env.CF_ACCESS_ISSUER;
  const audience = process.env.CF_ACCESS_AUD;
  if (!token || !issuer || !audience || !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer)) return false;

  if (claves?.issuer !== issuer) {
    claves = { issuer, jwks: createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer)) };
  }
  try {
    await jwtVerify(token, claves.jwks, {
      issuer, audience, algorithms: ["RS256"], requiredClaims: ["exp"],
    });
    return true;
  } catch {
    console.warn("admin: no se pudo verificar la identidad con Cloudflare Access");
    return false;
  }
}
