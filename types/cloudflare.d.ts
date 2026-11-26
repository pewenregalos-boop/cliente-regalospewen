import type { SendEmail } from "@cloudflare/workers-types";

declare global {
  interface CloudflareEnv extends Pick<Env, "DB" | "IMAGENES"> {
    CORREO?: SendEmail;
    CORREO_REMITENTE?: string;
  }
}
