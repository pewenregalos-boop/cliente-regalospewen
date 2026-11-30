export const tienda = {
  nombre: "Regalos Pewen",
  whatsapp: "https://wa.me/56932417625",
  telefono: "+56 9 3241 7625",
  correo: "pewenregalos@gmail.com",
  instagram: "https://www.instagram.com/regalos.pewen/",
  impresiones: "https://www.instagram.com/impresiones.pewen/",
  mapa: "https://maps.app.goo.gl/DpjLb14EWvoEt6b47",
  calle: "Los Jazmines 81",
};

export type Tienda = typeof tienda;
/** Crédito de quien hizo el sitio. */
export const credito = { texto: "Made by DannoTech", url: "https://dannotech.cl" };
export type Seccion = readonly [id: string, texto: string];
export type Horario = readonly [dia: string, hora: string];
export interface Categoria {
  slug: string;
  nombre: string;
  imagen: string;
  alt: string;
  incluye: string;
}
export interface Novedad {
  imagen: string;
  titulo: string;
  descripcion: string;
  fecha: string;
}

export const secciones: Seccion[] = [
  ["portada", "Portada"], ["quienes-somos", "Quiénes somos"],
  ["novedades", "Novedades"], ["catalogo", "Catálogo"],
  ["ubicacion", "Ubicación y horarios"], ["contacto", "Contacto"],
];

export const categorias: Categoria[] = [
  { slug: "emprendimientos", nombre: "Para emprendimientos", imagen: "/papeleria.svg", alt: "Ilustración de tarjetas y etiquetas personalizadas", incluye: "Tarjetas de presentación, stickers, tazones, jockeys y poleras con logo, lanyards, cuadernos, calendarios imantados, flyers, botellas con logo y bolsas de género o TNT personalizadas." },
  { slug: "regalos", nombre: "Regalos personalizados", imagen: "/regalo.svg", alt: "Ilustración de un regalo envuelto con cinta", incluye: "Llaveros, cojines para colorear y de apego, tazas personalizadas, libretas de bolsillo, mini mercadito, libros para colorear y agendas." },
  { slug: "cumpleanos", nombre: "Para cumpleaños", imagen: "/cumple.svg", alt: "Ilustración de una torta y banderines de fiesta", incluye: "Stickers, toppers, piñatas, cajas dulceras y banderines." },
];

export const novedades: Novedad[] = [
  { imagen: "/papeleria.svg", titulo: "Una etiqueta con tu sello", descripcion: "Una idea para el envoltorio: acompaña cada pedido con una etiqueta que lleve el nombre de tu emprendimiento.", fecha: "2026-11-12" },
  { imagen: "/regalo.svg", titulo: "Un regalo pensado para alguien", descripcion: "Un nombre, una fecha o una frase compartida pueden ser el punto de partida para un regalo personal.", fecha: "2026-11-05" },
];
export const productos = [] as const;
export function cotizarCategoria(nombre: string) {
  return `${tienda.whatsapp}?text=${encodeURIComponent(`Hola, quiero cotizar productos de la categoría: ${nombre}`)}`;
}
/** Abre WhatsApp con el mensaje ya escrito sobre el producto que se está viendo. */
export function consultarProducto({ titulo, precio, agotado }: { titulo: string; precio: string; agotado: boolean }) {
  const producto = `«${titulo}» (${precio})`;
  const mensaje = agotado ? `Hola, ¿cuándo vuelve a estar disponible ${producto}?` : `Hola, quiero consultar por ${producto}.`;
  return `${tienda.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
export const horarios: Horario[] = [
  ["Lunes a viernes", "08:00 – 23:00"], ["Sábado y domingo", "10:00 – 21:00"],
];

export interface Foto {
  src: string;
  alt: string;
  completa?: boolean; // se muestra entera, sin recortar
}
export interface Relato {
  texto: string;
  destacados: string[]; // frases del texto que se resaltan
  icono: "arbol" | "regalo" | "detalle" | "comunidad";
  foto: Foto;
}
export interface Entrega {
  titulo: string;
  detalle: string;
  puntos?: { nombre: string; mapa: string }[];
}

export interface LaminaFotos {
  diseno: "mosaico" | "album" | "columnas";
  fotos: Foto[];
}

const foto = (nombre: string, alt: string): Foto => ({ src: `/fotos/${nombre}.webp`, alt });

// Mosaico: la primera foto va en el espacio vertical. Álbum y columnas respetan el orden.
export const fotosPortada: LaminaFotos[] = [
  { diseno: "mosaico", fotos: [
    foto("libreta-comunicaciones", "Libreta de comunicaciones personalizada con dos conejos y un arcoíris"),
    foto("bolsas", "Bolsas de género sublimadas con un mensaje de agradecimiento"),
    foto("tarjetas-empresa", "Tarjetas de presentación impresas para una institución"),
  ] },
  { diseno: "album", fotos: [
    foto("calendario", "Calendario de escritorio personalizado"),
    foto("llaveros", "Llaveros de recuerdo para disertaciones"),
    foto("libretas-docentes", "Cuatro libretas con ilustraciones personalizadas"),
  ] },
  { diseno: "columnas", fotos: [
    foto("boligrafos", "Bolígrafos personalizados"),
    foto("lanyards", "Lanyards celestes con nombres impresos"),
  ] },
];

export const relatos: Relato[] = [
  { icono: "arbol", destacados: ["Universo Pewen", "Regalos Pewen", "Impresiones Pewen", "Püran Pewen"], foto: { ...foto("universo-pewen", "Logos de Regalos Pewen, Impresiones Pewen y Püran Pewen"), completa: true }, texto: "Somos parte de Universo Pewen, un proyecto que reúne nuestros tres emprendimientos familiares: Regalos Pewen, enfocado en la creación de productos y regalos personalizados; Impresiones Pewen, dedicado a la papelería y los servicios de impresión; y Püran Pewen, orientado al entretenimiento y la diversión familiar." },
  { icono: "regalo", destacados: ["soluciones personalizadas", "particulares como a empresas"], foto: foto("stand-dia-del-papa", "Puesto con tazas, cojines y cuadros para el Día del Papá"), texto: "En Regalos Pewen trabajamos para ofrecer soluciones personalizadas tanto a particulares como a empresas, adaptándonos a sus ideas, necesidades y proyectos." },
  { icono: "detalle", destacados: ["atención especial", "dedicación en cada detalle", "cercana y personalizada"], foto: foto("stand-pascua", "Canasto de Pascua con conejos y huevos de chocolate"), texto: "Creemos que cada cliente y cada proyecto merecen una atención especial. Por eso, ponemos dedicación en cada detalle, buscando entregar productos de calidad, un servicio responsable junto a una atención cercana y personalizada." },
  { icono: "comunidad", destacados: ["relaciones de confianza", "junto a nuestra comunidad"], foto: foto("stand-feria-del-libro", "Puesto con libretas, calendarios y llaveros en una feria"), texto: "Más que ofrecer productos, queremos construir relaciones de confianza, crecer junto a nuestra comunidad y ser parte de esos momentos y proyectos que son importantes para nuestros clientes." },
];

export const entregas: Entrega[] = [
  { titulo: "Despacho a domicilio", detalle: "Tiene un costo adicional." },
  { titulo: "Punto de retiro", detalle: "Sin costo.", puntos: [
    { nombre: `${tienda.calle}, Tomé`, mapa: tienda.mapa },
    { nombre: "Plaza de Tomé", mapa: "https://www.google.com/maps/search/?api=1&query=Plaza+de+Armas+de+Tom%C3%A9%2C+Chile" },
  ] },
];
