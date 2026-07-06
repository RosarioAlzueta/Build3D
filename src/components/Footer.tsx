import Link from "next/link";
import { FooterRain } from "./FooterRain";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/presupuesto", label: "Pedir presupuesto" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-white">
      <FooterRain />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10">
        <div className="flex flex-col gap-4">
          <Logo size={36} animated={false} variant="color" textColor="#ffffff" />
          <p className="font-ibm text-xs text-white/50 leading-relaxed mt-2">
            Si no existe, lo construimos.
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <p className="font-ibm text-[10px] uppercase tracking-widest text-white/30 mb-2">
            Navegación
          </p>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-ibm text-xs text-white/70 no-underline hover:text-white transition-colors duration-150"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="font-ibm text-[10px] uppercase tracking-widest text-white/30 mb-2">
            Contacto
          </p>
          <a
            href="https://wa.me/5492915060651"
            target="_blank"
            rel="noopener noreferrer"
            className="font-ibm text-xs text-white/70 no-underline hover:text-white transition-colors duration-150"
          >
            WhatsApp +54 9 291 506-0651
          </a>
          <p className="font-ibm text-xs text-white/40">
            🇦🇷 Bahía Blanca, Argentina — Envíos a todo el país
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-ibm text-[10px] text-white/30 uppercase tracking-widest">
          © {new Date().getFullYear()} BUILD.3D — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
