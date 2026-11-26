import test from "node:test";
import { api } from "./crud-local.ts";

test("sin excepción ni token, se rechazan todas las operaciones administrativas del catálogo y noticias", async () => {
  for (const recurso of ["categorias", "productos", "noticias"]) {
    for (const metodo of ["GET", "POST"]) await api(recurso, metodo, undefined, 403);
    for (const metodo of ["GET", "PUT", "DELETE"]) await api(`${recurso}/9007199254740991`, metodo, undefined, 403);
  }
});
