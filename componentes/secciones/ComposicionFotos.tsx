import type { Foto, LaminaFotos } from "../../data/tienda";

const rejillas = { mosaico: "grid-cols-[.85fr_1fr] grid-rows-2", columnas: "grid-cols-2" };
// Posición de cada foto del álbum, en el mismo orden que llegan.
const recuerdos = [
  "left-[2%] top-[5%] w-[52%] -rotate-3",
  "right-[2%] top-[8%] w-[44%] rotate-3",
  "bottom-[3%] left-[33%] w-[34%] rotate-1",
];

function Imagen({ foto, className }: { foto: Foto; className: string }) {
  return <img src={foto.src} alt={foto.alt} draggable={false} className={`contrast-foto saturate-foto ${className}`} />;
}

/** Varias fotos en una diapositiva 4:3. */
export default function ComposicionFotos({ lamina: { diseno, fotos } }: { lamina: LaminaFotos }) {
  return (
    <div>
      {diseno === "album" ? (
        <div className="relative aspect-[4/3]">
          {fotos.slice(0, recuerdos.length).map((foto, i) => (
            <figure key={foto.src} className={`absolute bg-marca-fondo p-1.5 pb-4 shadow-lamina ${recuerdos[i]}`}>
              <Imagen foto={foto} className="h-auto w-full" />
            </figure>
          ))}
        </div>
      ) : (
        <div className={`grid aspect-[4/3] gap-2 ${rejillas[diseno]}`}>
          {fotos.map((foto, i) => (
            <div key={foto.src} className={`relative min-h-0 overflow-hidden rounded-xl border-4 border-marca-fondo shadow-lamina ${diseno === "mosaico" && i === 0 ? "row-span-2" : ""}`}>
              <Imagen foto={foto} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
