import { CatalogoGrid } from "@/components/CatalogoGrid";

export const metadata = {
  title: "Catálogo — BUILD.3D",
  description:
    "Explorá nuestro catálogo de repuestos y piezas fabricadas con impresión 3D. Autopartes, piezas industriales, prototipos y diseños a medida.",
};

export default function CatalogoPage() {
  return (
    <main>
      <div className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-4">
            Catálogo
          </p>
          <h1
            className="font-syne text-[clamp(1.5rem,8vw,4rem)] text-[#0a0a0a] leading-[1.05] text-balance"
            style={{ letterSpacing: "-0.03em" }}
          >
            PIEZAS DISPONIBLES
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-0">
        <CatalogoGrid />
      </div>
    </main>
  );
}
