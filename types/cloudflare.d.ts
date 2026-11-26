import type { SendEmail } from "@cloudflare/workers-types";

declare global {
  interface CloudflareEnv {
    CORREO?: SendEmail;
    CORREO_REMITENTE?: string;
  }
}
