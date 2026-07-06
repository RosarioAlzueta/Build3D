import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export const metadata = {
  title: "Servicios — BUILD.3D",
  description:
    "Repuestos 3D, diseño a medida y prototipos rápidos. Conocé todos nuestros servicios de fabricación digital.",
};

const services = [
  {
    num: "01",
    title: "Repuestos",
    highlight: "3D",
    tagline: "Si existe, lo reproducimos. Si no existe, lo creamos.",
    desc: `Fabricamos piezas de repuesto para automóviles, maquinaria industrial, electrodomésticos y cualquier equipo que lo necesite. Con técnicas de ingeniería inversa y escáner 3D, podemos reproducir piezas discontinuadas con alta fidelidad.

Contamos con materiales que van desde PLA de alta resistencia hasta nylon y TPU para aplicaciones que requieren flexibilidad o exposición al calor. Cada pieza es verificada dimensionalmente antes de ser enviada.`,
    materials: ["PLA", "ABS", "PETG", "ASA", "TPU", "Nylon"],
    cases: [
      "Repuestos de autopartes descontinuadas",
      "Clips y carcasas de electrodomésticos",
      "Piezas de maquinaria industrial",
      "Accesorios y adaptadores vehiculares",
    ],
  },
  {
    num: "02",
    title: "Diseño a",
    highlight: "medida",
    tagline: "Tu idea, hecha realidad en 3 dimensiones.",
    desc: `Nuestro equipo de diseñadores trabaja desde cero con tus especificaciones. Podés traer un croquis en papel, un boceto digital, medidas en texto o simplemente describir lo que necesitás.

Usamos software CAD profesional (Fusion 360, SolidWorks, Rhino) para modelar la pieza con precisión. Te enviamos una vista previa 3D para validar antes de imprimir. Ideal para empresas que necesitan piezas únicas, personalización de productos o soluciones de ingeniería a medida.`,
    materials: ["Todos los materiales disponibles", "Composite", "Resinas de alta resistencia"],
    cases: [
      "Jigs y fixtures de producción",
      "Packaging y moldes",
      "Piezas ergonómicas personalizadas",
      "Adaptadores y conectores industriales",
    ],
  },
  {
    num: "03",
    title: "Prototipos",
    highlight: "rápidos",
    tagline: "De la idea al objeto físico en 48 horas.",
    desc: `Trabajamos con startups, diseñadores industriales y equipos de producto que necesitan iterar rápido. Nuestro servicio de prototipado express te permite tener una pieza física en mano en menos de 48 horas desde que aprobás el diseño.

Con sistemas de impresión de alta resolución podemos producir prototipos con tolerancias de ±0.2mm, superficies lisas y detalles finos. Ideal para pruebas de concepto, validaciones de usuario y muestras para inversores.`,
    materials: ["PLA+", "Resina UV", "ABS", "PETG", "TPU"],
    cases: [
      "Prototipos de producto para pitch",
      "Modelos de presentación a clientes",
      "Pruebas de ensamblaje y tolerancias",
      "MVPs físicos para startups hardware",
    ],
  },
];

export default function ServiciosPage() {
  return (
    <main>
      <div className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-4">
            Servicios
          </p>
          <h1
            className="font-syne text-[clamp(1.5rem,8vw,4rem)] text-[#0a0a0a] leading-[1.05] text-balance"
            style={{ letterSpacing: "-0.03em" }}
          >
            LO QUE HACEMOS
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {services.map((s) => (
          <FadeIn key={s.num} className="py-16 md:py-20 border-b border-[#0a0a0a]">
            {/* Título row — número + heading a ancho completo */}
            <div className="flex items-baseline gap-6 mb-8">
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/30 shrink-0 w-6">
                {s.num}
              </p>
              <h2
                className="font-syne text-[clamp(1.5rem,7.5vw,4rem)] text-[#0a0a0a] leading-[1.05]"
                style={{ letterSpacing: "-0.03em" }}
              >
                {s.title} <span style={{ color: "#c8302a" }}>{s.highlight}</span>
              </h2>
            </div>

            {/* Contenido — materiales + descripción en dos columnas */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pl-0 md:pl-12">
              <div className="md:col-span-4">
                <p className="font-ibm text-xs text-[#0a0a0a]/50 italic mb-6">{s.tagline}</p>
                <div className="mb-6">
                  <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/30 mb-3">
                    Materiales
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.materials.map((m) => (
                      <span
                        key={m}
                        className="font-ibm text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[#0a0a0a]/20 text-[#0a0a0a]/60"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 md:pl-8">
                <div className="font-ibm text-xs text-[#0a0a0a]/70 leading-relaxed whitespace-pre-line mb-8">
                  {s.desc}
                </div>
                <div>
                  <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/30 mb-3">
                    Casos de uso
                  </p>
                  <ul className="flex flex-col gap-2">
                    {s.cases.map((c) => (
                      <li key={c} className="flex gap-3 items-start">
                        <span
                          style={{ color: "#c8302a" }}
                          className="font-ibm text-xs mt-0.5 shrink-0"
                        >
                          —
                        </span>
                        <span className="font-ibm text-xs text-[#0a0a0a]/70">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="font-syne text-[clamp(1.8rem,4vw,2.5rem)] text-white leading-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              ¿Necesitás alguno de estos servicios?
            </h2>
          </div>
          <Link
            href="/presupuesto"
            className="shrink-0 px-8 py-4 bg-white text-[#0a0a0a] font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block"
          >
            Pedir presupuesto →
          </Link>
        </div>
      </FadeIn>
    </main>
  );
}
