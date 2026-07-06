import Link from "next/link";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarMobile } from "./NavbarMobile";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative">
        <NavbarLogo />

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-ibm text-xs uppercase tracking-widest text-[#0a0a0a] no-underline hover:opacity-50 transition-opacity duration-150"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/presupuesto"
          className="hidden md:inline-block px-5 py-2.5 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150"
        >
          Pedir presupuesto
        </Link>

        <NavbarMobile />
      </div>
    </header>
  );
}
