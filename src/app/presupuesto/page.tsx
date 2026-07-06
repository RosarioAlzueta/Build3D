import { PresupuestoForm } from "@/components/PresupuestoForm";

export const metadata = {
  title: "Pedir presupuesto — BUILD.3D",
  description: "Completá el formulario y recibís tu presupuesto en menos de 24 horas.",
};

export default function PresupuestoPage() {
  return (
    <main>
      <div className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-4">
            Presupuesto
          </p>
          <h1
            className="font-syne text-[clamp(1.75rem,8vw,3.5rem)] text-[#0a0a0a] leading-[1.05] mb-4 text-balance"
            style={{ letterSpacing: "-0.03em" }}
          >
            PEDÍ TU PRESUPUESTO
          </h1>
          <p className="font-ibm text-xs text-[#0a0a0a]/50 max-w-md leading-relaxed">
            Completá el formulario en 5 pasos y recibís respuesta en menos de 24hs. Sin compromiso.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <PresupuestoForm />
        </div>

        <aside className="flex flex-col gap-8">
          <div className="border border-[#0a0a0a] p-6">
            <p className="font-syne text-sm text-[#0a0a0a] mb-4">¿Por qué elegirnos?</p>
            <ul className="flex flex-col gap-3">
              {[
                "Respuesta en menos de 24hs",
                "Sin compromiso de compra",
                "Fabricación 100% local",
                "Envíos a todo el país",
                "Materiales certificados",
              ].map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span style={{ color: "#c8302a" }} className="font-ibm text-xs mt-0.5">
                    —
                  </span>
                  <span className="font-ibm text-xs text-[#0a0a0a]/70 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#0a0a0a] p-6">
            <p className="font-syne text-sm text-[#0a0a0a] mb-3">Preferís hablar directo</p>
            <a
              href="https://wa.me/5492915060651"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center px-5 py-3 border border-[#0a0a0a] font-ibm text-xs uppercase tracking-widest text-[#0a0a0a] no-underline hover:bg-[#0a0a0a] hover:text-white transition-colors duration-150"
            >
              WhatsApp →
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
