import type { ComponentPropsWithoutRef } from "react";

export default function EnlaceExterno({ children, ...props }: ComponentPropsWithoutRef<"a">) {
  return <a {...props} target="_blank" rel="noopener">{children}</a>;
}
