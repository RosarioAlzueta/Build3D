"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PrintedBlock, PrintedHex, PrintedLBracket } from "./PrintedPieces";

const filters = ["Todos", "Autopartes", "Industrial", "Personalizado", "Prototipos"] as const;
type Filter = (typeof filters)[number];

type PieceVariant = "block" | "hex" | "bracket";

const items: {
  name: string;
  category: string;
  color: string;
  desc: string;
  piece: PieceVariant;
  size: number;
  image?: string;
}[] = [
  {
    name: "Soporte motor Toyota",
    category: "Autopartes",
    color: "#c8302a",
    desc: "Soporte superior motor 1.8 — compatible serie 2010–2018",
    piece: "block",
    size: 110,
    image: "/catalog/soporte-motor-toyota.png",
  },
  {
    name: "Engranaje industrial 32T",
    category: "Industrial",
    color: "#1b3fab",
    desc: "Engranaje recto módulo 2 — acero reforzado PLA",
    piece: "hex",
    size: 120,
    image: "/catalog/engranaje-industrial-32t.png",
  },
  {
    name: "Tapa válvula VW Golf",
    category: "Autopartes",
    color: "#c8302a",
    desc: "Tapa válvula motor 1.6 — incluye junta",
    piece: "block",
    size: 95,
    image: "/catalog/tapa-valvula-vw-golf.png",
  },
  {
    name: "Bracket montaje CNC",
    category: "Industrial",
    color: "#1b3fab",
    desc: "Bracket perfil 40x40 — compatible estándar T-slot",
    piece: "bracket",
    size: 105,
    image: "/catalog/bracket-montaje-cnc.png",
  },
  {
    name: "Manija Interior de Puerta",
    category: "Autopartes",
    color: "#c8302a",
    desc: "Manija interior de puerta — compatible con múltiples modelos",
    piece: "hex",
    size: 100,
    image: "/catalog/manija-interior-puerta.png",
  },
  {
    name: "Palanca freno personal",
    category: "Personalizado",
    color: "#e8c018",
    desc: "Diseño a medida — ergonomía optimizada",
    piece: "bracket",
    size: 90,
    image: "/catalog/palanca-freno-personal.png",
  },
  {
    name: "Tapa depósito Ford",
    category: "Autopartes",
    color: "#c8302a",
    desc: "Tapa depósito líquido frenos — serie F-150",
    piece: "block",
    size: 100,
    image: "/catalog/tapa-deposito-ford.png",
  },
  {
    name: "Guía carril aluminio",
    category: "Industrial",
    color: "#1b3fab",
    desc: "Guía lineal 200mm — impresión PETG",
    piece: "bracket",
    size: 115,
    image: "/catalog/guia-carril-aluminio.png",
  },
  {
    name: "Carcasa electrónica IP54",
    category: "Personalizado",
    color: "#e8c018",
    desc: "Carcasa sellada para PCB — medidas a pedido",
    piece: "block",
    size: 105,
    image: "/catalog/carcasa-electronica-ip54.png",
  },
  {
    name: "Piñón transmisión",
    category: "Industrial",
    color: "#1b3fab",
    desc: "Piñón transmisión 18 dientes — nylon reforzado",
    piece: "hex",
    size: 110,
    image: "/catalog/pinon-transmision.png",
  },
  {
    name: "Kit sensores impresora",
    category: "Prototipos",
    color: "#e8c018",
    desc: "Soporte multi-sensor — material PLA+",
    piece: "bracket",
    size: 95,
    image: "/catalog/kit-sensores-impresora.png",
  },
  {
    name: "Clips interior auto",
    category: "Autopartes",
    color: "#c8302a",
    desc: "Clips plástico interior — lote x10",
    piece: "hex",
    size: 85,
    image: "/catalog/clips-interior-auto.png",
  },
];

function PiecePreview({
  piece,
  color,
  size,
  uid,
}: {
  piece: PieceVariant;
  color: string;
  size: number;
  uid: string;
}) {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{
        background: "radial-gradient(ellipse at 40% 40%, #1e1e1e 0%, #0a0a0a 100%)",
        filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.7))",
      }}
    >
      {piece === "block" && <PrintedBlock color={color} size={size} uid={uid} />}
      {piece === "hex" && <PrintedHex color={color} size={size} uid={uid} />}
      {piece === "bracket" && <PrintedLBracket color={color} size={size} uid={uid} />}
    </div>
  );
}

export function CatalogoGrid() {
  const [active, setActive] = useState<Filter>("Todos");

  const visible = active === "Todos" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      {/* Filters — horizontal scroll on mobile, static strip on desktop */}
      <div className="relative border-b border-[#0a0a0a]">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex min-w-max">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className="font-ibm text-[10px] uppercase tracking-widest px-5 min-h-[44px] border-r border-[#0a0a0a] transition-colors duration-150 cursor-pointer flex-none"
                style={{
                  backgroundColor: active === f ? "#0a0a0a" : "transparent",
                  color: active === f ? "#ffffff" : "#0a0a0a",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        {/* Fade-out hint on mobile to signal scrollability */}
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 md:hidden"
          style={{
            background: "linear-gradient(to right, transparent, #ffffff)",
          }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#0a0a0a]">
        {visible.map((item, i) => (
          <div key={item.name} className="border-b border-r border-[#0a0a0a] flex flex-col group">
            {/* Image area */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#0a0a0a]">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <PiecePreview
                    piece={item.piece}
                    color={item.color}
                    size={item.size}
                    uid={`cat-${i}`}
                  />
                )}
              </div>
              {/* Category color hairline */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px]"
                style={{ backgroundColor: item.color }}
              />
            </div>

            {/* Info */}
            <div className="p-5 flex flex-col flex-1">
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/40 mb-1">
                {item.category}
              </p>
              <p className="font-syne text-sm text-[#0a0a0a] mb-2 leading-tight">{item.name}</p>
              <p className="font-ibm text-[10px] text-[#0a0a0a]/50 leading-relaxed mb-4 flex-1">
                {item.desc}
              </p>
              <Link
                href="/presupuesto"
                className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a] no-underline border-b border-[#0a0a0a] pb-0.5 hover:text-[#c8302a] hover:border-[#c8302a] transition-colors duration-150 w-fit"
              >
                Pedir esta pieza
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {visible.length === 0 && (
        <div className="py-24 text-center border border-[#0a0a0a]">
          <p className="font-ibm text-xs text-[#0a0a0a]/40 uppercase tracking-widest">
            No hay piezas en esta categoría
          </p>
        </div>
      )}

      {/* Banner */}
      <div className="mt-0 border border-t-0 border-[#0a0a0a] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-syne text-lg text-[#0a0a0a] mb-2 leading-tight">
            ¿No encontrás lo que buscás?
          </p>
          <p className="font-ibm text-xs text-[#0a0a0a]/50">La diseñamos desde cero.</p>
        </div>
        <Link
          href="/presupuesto"
          className="px-6 py-3 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest no-underline hover:scale-[0.97] transition-transform duration-150 inline-block whitespace-nowrap"
        >
          Pedir presupuesto →
        </Link>
      </div>
    </div>
  );
}
