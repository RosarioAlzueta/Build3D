import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { HeroObjects } from "@/components/HeroObjects";
import { Ticker } from "@/components/Ticker";

const services = [
  {
    num: "01",
    title: "Repuestos",
    highlight: "3D",
    desc: "Fabricamos piezas de repuesto en materiales de ingeniería: ASA para calor y motor, PETG para carga media, Nylon para desgaste. Si tenés la pieza original, medidas o foto, la reproducimos.",
  },
  {
    num: "02",
    title: "Diseño a",
    highlight: "medida",
    desc: "Modelamos desde cero cualquier pieza que necesités. Nuestro equipo de diseño 3D trabaja con tus especificaciones o a partir de croquis y medidas.",
  },
  {
    num: "03",
    title: "Prototipos",
    highlight: "rápidos",
    desc: "Pasá de la idea al objeto físico en 48 horas. Ideal para ingenieros, diseñadores y empresas que necesitan iterar rápido antes de producción.",
  },
];

const materials = [
  { code: "PETG", use: "Resistencia mecánica · uso general" },
  { code: "ASA", use: "Resistencia al calor y UV · exterior y motor" },
  { code: "Nylon", use: "Alta carga y desgaste · industrial" },
  { code: "TPU", use: "Flexible · juntas y amortiguación" },
];

const catalog = [
  {
    name: "Soporte motor Toyota",
    category: "Autopartes",
    color: "#c8302a",
    image: "/catalog/soporte-motor-toyota.png",
  },
  {
    name: "Engranaje industrial 32T",
    category: "Industrial",
    color: "#1e3878",
    image: "/catalog/engranaje-industrial-32t.png",
  },
  {
    name: "Tapa válvula VW",
    category: "Autopartes",
    color: "#c8302a",
    image: "/catalog/tapa-valvula-vw-golf.png",
  },
  {
    name: "Bracket montaje CNC",
    category: "Industrial",
    color: "#1e3878",
    image: "/catalog/bracket-montaje-cnc.png",
  },
];

const steps = [
  {
    num: "01",
    title: "Mandá la consulta",
    desc: "Completá el formulario o escribinos por WhatsApp con foto, medidas, marca/modelo y uso previsto de la pieza.",
  },
  {
    num: "02",
    title: "Recibís el presupuesto",
    desc: "En menos de 24hs te enviamos un presupuesto detallado con tiempo de entrega, material y costo.",
  },
  {
    num: "03",
    title: "La pieza llega a tu puerta",
    desc: "Fabricamos tu pieza con impresoras de alta precisión y la enviamos a cualquier punto del país.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-grid border-b border-[#0a0a0a] min-h-[calc(100vh-64px)]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[calc(100vh-64px)]">
          {/* Left column */}
          <div className="flex flex-col justify-center py-16 md:py-24 md:border-r border-[#0a0a0a] pr-0 md:pr-12">
            <span className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/50 mb-4 inline-block border border-[#0a0a0a]/20 px-3 py-1.5 w-fit">
              Impresión 3D · Bahía Blanca · 48hs
            </span>

            <h1
              className="font-syne text-[clamp(1.5rem,9vw,5.5rem)] leading-[1.05] text-[#0a0a0a] mb-6"
              style={{ letterSpacing: "-0.03em" }}
            >
              DISEÑO.
              <br />
              FABRICACIÓN.
              <br />
              <span style={{ color: "#c8302a" }}>3D.</span>
            </h1>

            <p className="font-ibm text-sm text-[#0a0a0a]/70 leading-relaxed mb-10 max-w-md">
              Si el repuesto original sale caro o no se consigue, lo fabricamos. PETG, ASA, Nylon y
              más. Entrega en 48hs a todo el país.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/presupuesto"
                className="px-6 py-3.5 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block"
              >
                Pedir presupuesto
              </Link>
              <Link
                href="/catalogo"
                className="px-6 py-3.5 bg-transparent text-[#0a0a0a] border border-[#0a0a0a] font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block"
              >
                Ver catálogo
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[#0a0a0a]/10 pt-10">
              {[
                { value: "500+", label: "Piezas fabricadas" },
                { value: "48hs", label: "Entrega express" },
                { value: "100%", label: "Fabricado en Argentina" },
              ].map((m) => (
                <div key={m.label}>
                  <p className="font-syne text-2xl text-[#0a0a0a] leading-none mb-1">{m.value}</p>
                  <p className="font-ibm text-[10px] text-[#0a0a0a]/50 uppercase tracking-widest leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — 3D objects */}
          <div className="hidden md:block relative">
            <HeroObjects />
          </div>
        </div>
      </section>

      {/* Ticker */}
      <Ticker />

      {/* Services */}
      <section className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <FadeIn className="mb-10">
            <h2 className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/50">
              Servicios
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0a0a0a]">
            {services.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.15} className="p-8 md:p-10">
                <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-3">
                  {s.num}
                </p>
                <h3 className="font-syne text-2xl leading-tight text-[#0a0a0a] mb-4">
                  {s.title} <span style={{ color: "#c8302a" }}>{s.highlight}</span>
                </h3>
                <p className="font-ibm text-xs text-[#0a0a0a]/70 leading-relaxed">{s.desc}</p>
              </FadeIn>
            ))}
          </div>

          {/* Materials strip */}
          <FadeIn className="mt-16 pt-8 border-t border-[#0a0a0a]/15">
            <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/50 mb-6">
              Materiales disponibles
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#0a0a0a]/20 border border-[#0a0a0a]/20">
              {materials.map((mat) => (
                <div key={mat.code} className="p-5 bg-white">
                  <p className="font-syne text-sm text-[#0a0a0a] mb-1.5">{mat.code}</p>
                  <p className="font-ibm text-[11px] text-[#0a0a0a]/60 leading-relaxed">
                    {mat.use}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <FadeIn className="mb-8">
            <h2 className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/50">
              ¿Cómo funciona?
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0a0a0a]">
            {steps.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.15} className="p-8 md:p-10">
                <p
                  className="font-syne text-[clamp(4rem,8vw,6rem)] text-[#0a0a0a]/08 leading-none mb-4 select-none"
                  style={{ letterSpacing: "-0.04em" }}
                >
                  {s.num}
                </p>
                <h3 className="font-syne text-xl text-[#0a0a0a] mb-3 leading-tight">{s.title}</h3>
                <p className="font-ibm text-xs text-[#0a0a0a]/70 leading-relaxed">{s.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo destacado */}
      <section className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <FadeIn className="flex items-baseline justify-between mb-8">
            <h2
              className="font-syne text-[clamp(1.75rem,8vw,3.5rem)] text-[#0a0a0a] leading-none"
              style={{ letterSpacing: "-0.03em" }}
            >
              CATÁLOGO
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-l border-[#0a0a0a]">
            {catalog.map((item) => (
              <FadeIn key={item.name} className="border-b border-r border-[#0a0a0a] flex flex-col">
                <div className="aspect-square w-full relative overflow-hidden">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: item.color, opacity: 0.9 }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(255,255,255,0.1) 6px, rgba(255,255,255,0.1) 7px)",
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/60 mb-1">
                    {item.category}
                  </p>
                  <p className="font-syne text-sm text-[#0a0a0a] mb-3 leading-tight">{item.name}</p>
                  <Link
                    href="/presupuesto"
                    className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a] no-underline border-b border-[#0a0a0a] pb-0.5 hover:text-[#c8302a] hover:border-[#c8302a] transition-colors duration-150"
                  >
                    Pedir esta pieza
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-8 text-right">
            <Link
              href="/catalogo"
              className="font-syne text-lg text-[#0a0a0a] no-underline hover:text-[#c8302a] transition-colors duration-150"
              style={{ letterSpacing: "-0.02em" }}
            >
              Ver catálogo completo →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="bg-[#0a0a0a]">
        <FadeIn className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2
            className="font-syne text-[clamp(1.5rem,7.5vw,4.5rem)] text-white leading-[1.05] mb-6 text-balance"
            style={{ letterSpacing: "-0.03em" }}
          >
            ¿NECESITÁS UNA <span className="color-cycle">PIEZA</span>?
          </h2>
          <p className="font-ibm text-sm text-white/50 mb-10 max-w-md mx-auto leading-relaxed">
            Si no está en el catálogo, la fabricamos desde cero.
          </p>
          <Link
            href="/presupuesto"
            className="inline-block px-8 py-4 bg-white text-[#0a0a0a] font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150"
          >
            Pedir presupuesto →
          </Link>
        </FadeIn>
      </section>
    </main>
  );
}
