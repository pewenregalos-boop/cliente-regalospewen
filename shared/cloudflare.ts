import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function bindings() {
  const { env } = await getCloudflareContext({ async: true });
  return env;
}
