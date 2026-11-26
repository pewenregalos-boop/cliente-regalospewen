export interface CategoriaCatalogo {
  id: number;
  slug: string;
  titulo: string;
  descripcion: string;
  clave: string | null;
  alt: string | null;
}

export interface ProductoCatalogo {
  id: number;
  titulo: string;
  descripcion: string;
  precio: number | null;
  estado: "publicado" | "agotado";
  categoria: string;
  categoria_slug: string;
  clave: string | null;
  alt: string | null;
}

export type FotoCatalogo = { clave: string; alt: string };
export type ProductoDetalle = ProductoCatalogo & { fotos: FotoCatalogo[] };
