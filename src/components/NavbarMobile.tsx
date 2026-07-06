"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
];

export function NavbarMobile() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="md:hidden flex flex-col justify-center gap-[5px] w-11 h-11 cursor-pointer"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
      >
        <span
          className="block h-[1px] bg-[#0a0a0a] transition-transform duration-200 origin-center"
          style={{ transform: open ? "translateY(6px) rotate(45deg)" : undefined }}
        />
        <span
          className="block h-[1px] bg-[#0a0a0a] transition-opacity duration-200"
          style={{ opacity: open ? 0 : 1 }}
        />
        <span
          className="block h-[1px] bg-[#0a0a0a] transition-transform duration-200 origin-center"
          style={{ transform: open ? "translateY(-6px) rotate(-45deg)" : undefined }}
        />
      </button>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-[#0a0a0a] z-50">
          <nav className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 border-b border-[#0a0a0a] font-ibm text-xs uppercase tracking-widest text-[#0a0a0a] no-underline hover:bg-[#0a0a0a] hover:text-white transition-colors duration-150"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/presupuesto"
              onClick={() => setOpen(false)}
              className="m-4 px-6 py-3 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest text-center no-underline"
            >
              Pedir presupuesto
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
