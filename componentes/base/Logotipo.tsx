import { Heart } from "lucide-react";
import { tienda } from "../../data/tienda";

/** Nombre de la tienda como logotipo: la primera palabra en tinta y el resto destacado. */
export default function Logotipo() {
  const [primera, ...resto] = tienda.nombre.split(" ");
  return (
    <span className="font-marca text-[1.15rem] font-normal leading-none text-marca-texto escritorio:flex escritorio:flex-col escritorio:items-center escritorio:text-[1.35rem]">
      <span>{primera} </span>
      <span className="bg-intenso bg-clip-text px-[.06em] pb-[.1em] text-transparent escritorio:text-[2.2rem]">{resto.join(" ")}</span>
      <span aria-hidden="true" className="hidden w-full items-center justify-center gap-2 escritorio:flex">
        <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-marca-fucsia/10 to-marca-fucsia/80" />
        <Heart size={12} className="fill-current text-marca-acento" />
        <span className="h-0.5 w-8 rounded-full bg-gradient-to-l from-marca-fucsia/10 to-marca-fucsia/80" />
      </span>
    </span>
  );
}
