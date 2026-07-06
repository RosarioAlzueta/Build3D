import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export const metadata = {
  title: "Nosotros — BUILD.3D",
  description:
    "BUILD.3D es un laboratorio de diseño y fabricación digital. Conocé nuestra historia, tecnología y materiales.",
};

const tech = [
  {
    name: "FDM — Fused Deposition Modeling",
    desc: "Impresión capa por capa para piezas funcionales y estructurales.",
  },
  {
    name: "SLA — Stereolithography",
    desc: "Resina UV para piezas de alta resolución y superficie lisa.",
  },
  {
    name: "Modelado CAD paramétrico",
    desc: "Fusion 360, SolidWorks y Rhino para diseño técnico preciso.",
  },
  {
    name: "Ingeniería inversa",
    desc: "Escáner 3D y metrología para reproducir piezas existentes.",
  },
];

const materials = [
  { name: "PLA / PLA+", props: "Rigidez, buena resolución, económico" },
  { name: "ABS", props: "Resistencia al impacto y al calor" },
  { name: "PETG", props: "Resistencia química, semitransparente" },
  { name: "TPU", props: "Flexible, elastomérico" },
  { name: "Nylon PA12", props: "Alta resistencia mecánica y fricción" },
  { name: "Resina UV", props: "Alta resolución, detalles finos" },
  { name: "ASA", props: "Resistencia UV para uso exterior" },
];

export default function NosotrosPage() {
  return (
    <main>
      <div className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-6">
            Nosotros
          </p>
          <h1
            className="font-syne text-[clamp(1.5rem,8.5vw,5rem)] text-[#0a0a0a] leading-[1.05] max-w-4xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            BUILD.3D ES UN <br />
            <span style={{ color: "#c8302a" }}>LABORATORIO</span>
            <br />
            DE DISEÑO.
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#0a0a0a]">
        <FadeIn className="md:col-span-5">
          <h2
            className="font-syne text-2xl text-[#0a0a0a] mb-6 leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            De la fabricación tradicional a la digital
          </h2>
        </FadeIn>
        <FadeIn className="md:col-span-7">
          <div className="font-ibm text-xs text-[#0a0a0a]/70 leading-relaxed space-y-4">
            <p>
              Nacimos como respuesta a un problema concreto: la imposibilidad de conseguir repuestos
              para piezas descontinuadas. Cada vez más productos quedan sin soporte, y los talleres
              mecánicos, fabricas y particulares se enfrentan a costos altísimos o directamente al
              descarte de equipos que funcionan perfectamente salvo por una sola pieza rota.
            </p>
            <p>
              BUILD.3D resuelve ese problema. Con tecnología de impresión 3D, modelado paramétrico e
              ingeniería inversa, fabricamos lo que el mercado ya no ofrece. En menos de 48 horas y
              a una fracción del costo de un molde tradicional.
            </p>
            <p>
              También trabajamos con empresas, estudios de diseño y startups que necesitan
              velocidad: prototipos físicos para validar, jigs de producción, o piezas únicas que no
              justifican una herramienta industrial.
            </p>
            <p>
              Todo fabricado en Argentina, con materiales certificados y control de calidad en cada
              pieza.
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 border-b border-[#0a0a0a]">
        <FadeIn className="mb-12">
          <h2
            className="font-syne text-xl text-[#0a0a0a] leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Tecnología disponible
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-[#0a0a0a]">
          {tech.map((t) => (
            <FadeIn key={t.name} className="border-b border-r border-[#0a0a0a] p-8">
              <p className="font-syne text-sm text-[#0a0a0a] mb-2">{t.name}</p>
              <p className="font-ibm text-xs text-[#0a0a0a]/50">{t.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 border-b border-[#0a0a0a]">
        <FadeIn className="mb-12">
          <h2
            className="font-syne text-xl text-[#0a0a0a] leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Materiales disponibles
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border-t border-l border-[#0a0a0a]">
          {materials.map((m) => (
            <FadeIn key={m.name} className="border-b border-r border-[#0a0a0a] p-6">
              <p className="font-syne text-sm text-[#0a0a0a] mb-2">{m.name}</p>
              <p className="font-ibm text-[10px] text-[#0a0a0a]/40 leading-relaxed">{m.props}</p>
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn>
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-6">
            ¿Trabajamos juntos?
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/presupuesto"
              className="px-8 py-4 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block"
            >
              Pedir presupuesto →
            </Link>
            <Link
              href="/contacto"
              className="px-8 py-4 border border-[#0a0a0a] text-[#0a0a0a] font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block"
            >
              Contacto
            </Link>
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
