import { createRemoteJWKSet, jwtVerify } from "jose";

let claves: { issuer: string; jwks: ReturnType<typeof createRemoteJWKSet> } | undefined;

export async function accesoAdministrativo(headers: Headers): Promise<boolean> {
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
