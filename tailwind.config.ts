import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const marca = {
  rosa: "#FEACF4",
  fuerte: "#FF85CE",
  fondo: "#ffffff",
  superficie: "#fff7fc",
  borde: "#ddc8d6",
  control: "#866d7d",
  texto: "#30242c",
  suave: "#594853",
  acento: "#982165",
  "acento-hover": "#74174d",
  trama: "#c686ae47",
  sombra: "#50213f20",
};

export default {
  content: ["./app/**/*.{ts,tsx}", "./componentes/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { marca },
      screens: { estrecho: "391px", panel: "481px", tablet: "701px", escritorio: "961px" },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
        serif: ["Georgia", '"Times New Roman"', "serif"],
        menu: ['"Segoe UI"', "system-ui", "sans-serif"],
      },
      spacing: { header: "68px", indice: "14rem" },
      width: {
        contenido: "min(1160px, calc(100% - 2.5rem))",
        panel: "min(44rem, calc(100% - 2rem))",
        logo: "clamp(128px, 11.5vw, 160px)",
      },
      borderRadius: { tarjeta: "1.75rem" },
      boxShadow: {
        lamina: `0 18px 48px ${marca.sombra}`,
        activo: `0 2px 6px ${marca.sombra}`,
        foco: `0 0 0 2px ${marca.trama}`,
      },
      dropShadow: { sello: `0 10px 15px ${marca.sombra}` },
      backgroundImage: {
        portada: `radial-gradient(ellipse at 82% 55%, ${marca.superficie}, ${marca.fondo} 63%)`,
        trama: `repeating-radial-gradient(ellipse at 50% 130%, transparent 0 16px, ${marca.trama} 17px 18px, transparent 19px 32px)`,
        puntos: `radial-gradient(circle, ${marca.acento} 2px, transparent 2.5px)`,
      },
      keyframes: {
        aparecer: { from: { opacity: "0.8", translate: "0 4px" }, to: { opacity: "1", translate: "0 0" } },
        retrato: { from: { opacity: "0.5", translate: "0 .65rem", rotate: "-1deg" } },
        llenar: { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
      },
      animation: {
        aparecer: "aparecer .32s cubic-bezier(.2,.7,.3,1)",
        retrato: "retrato .55s ease-out",
        // Duración de cada diapositiva en el carrusel con barra de tiempo.
        llenar: "llenar 8s linear forwards",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant("fine-pointer", "@media (hover: hover) and (pointer: fine)");
    }),
  ],
} satisfies Config;
