import type { ComponentPropsWithoutRef } from "react";

export default function EnlaceExterno({ children, rel = "noopener", ...props }: ComponentPropsWithoutRef<"a">) {
  return <a {...props} target="_blank" rel={rel}>{children}</a>;
}
