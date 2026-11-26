import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

if (process.env.NODE_ENV === "development") void initOpenNextCloudflareForDev({ remoteBindings: false });

export default {
  output: "standalone",
} satisfies NextConfig;
