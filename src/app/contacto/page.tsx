import { ContactoForm } from "@/components/ContactoForm";

export const metadata = {
  title: "Contacto — BUILD.3D",
  description: "Contactate con BUILD.3D por WhatsApp, email o el formulario de contacto.",
};

const info = [
  { label: "WhatsApp", value: "+54 9 291 506-0651", href: "https://wa.me/5492915060651" },
  { label: "Email", value: "hola@build3d.com.ar", href: "mailto:hola@build3d.com.ar" },
  { label: "Ciudad", value: "Buenos Aires, Argentina", href: null },
  { label: "Envíos", value: "Todo el país", href: null },
];

export default function ContactoPage() {
  return (
    <main>
      <div className="border-b border-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="font-ibm text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/40 mb-4">
            Contacto
          </p>
          <h1
            className="font-syne text-[clamp(1.75rem,9vw,3.5rem)] text-[#0a0a0a] leading-[1.05]"
            style={{ letterSpacing: "-0.03em" }}
          >
            HABLEMOS
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16 border-b border-[#0a0a0a]">
        <div>
          <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/40 mb-8">
            Formulario de contacto
          </p>
          <ContactoForm />
        </div>

        <div>
          <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/40 mb-8">
            Datos de contacto
          </p>
          <div className="flex flex-col gap-0 border border-[#0a0a0a]">
            {info.map((item, i) => (
              <div
                key={item.label}
                className="flex flex-col p-6"
                style={{ borderBottom: i < info.length - 1 ? "1px solid #0a0a0a" : undefined }}
              >
                <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/30 mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-syne text-lg text-[#0a0a0a] no-underline hover:text-[#c8302a] transition-colors duration-150"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className="font-syne text-lg text-[#0a0a0a]"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 border border-[#0a0a0a]">
            <p className="font-ibm text-xs text-[#0a0a0a]/50 leading-relaxed">
              Para presupuestos, usá el formulario de 5 pasos donde podés darnos todos los detalles
              necesarios para darte una respuesta precisa y rápida.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
