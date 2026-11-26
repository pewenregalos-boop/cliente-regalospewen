import type { ReactNode } from "react";
import "./catalogo.css";

export default function LayoutCatalogo({ children }: { children: ReactNode }) {
  return <main className="wrap catalogo-publico">{children}</main>;
}
