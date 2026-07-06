"use client";

import { useState } from "react";

const tiposConsulta = [
  "Repuesto puntual",
  "Proyecto de diseño",
  "Prototipo",
  "Consulta técnica",
  "Otra",
];

export function ContactoForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", tipo: "", mensaje: "" });

  function set(key: keyof typeof form, val: string) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola BUILD.3D!\n\nNombre: ${form.nombre}\nEmail: ${form.email}\nTipo: ${form.tipo}\n\n${form.mensaje}`
    );
    setSent(true);
    setTimeout(() => {
      window.open(`https://wa.me/5492915060651?text=${msg}`, "_blank");
    }, 600);
  }

  if (sent) {
    return (
      <div className="py-16 text-center">
        <div className="w-10 h-10 bg-[#0a0a0a] flex items-center justify-center mx-auto mb-6">
          <span className="text-white">✓</span>
        </div>
        <p className="font-syne text-lg text-[#0a0a0a] mb-2">¡Mensaje enviado!</p>
        <p className="font-ibm text-xs text-[#0a0a0a]/50">Te respondemos en menos de 24hs.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {[
        { key: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre" },
        { key: "email", label: "Email", type: "email", placeholder: "tu@email.com" },
      ].map((f) => (
        <label key={f.key} className="flex flex-col gap-1.5">
          <span className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50">
            {f.label}
          </span>
          <input
            type={f.type}
            placeholder={f.placeholder}
            required
            value={form[f.key as keyof typeof form]}
            onChange={(e) => set(f.key as keyof typeof form, e.target.value)}
            className="border border-[#0a0a0a] px-4 py-3 font-ibm text-sm outline-none focus:border-[#c8302a] transition-colors duration-150 bg-white"
          />
        </label>
      ))}

      <div>
        <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-2">
          Tipo de consulta
        </p>
        <select
          required
          value={form.tipo}
          onChange={(e) => set("tipo", e.target.value)}
          className="border border-[#0a0a0a] px-4 py-3 font-ibm text-sm outline-none focus:border-[#c8302a] transition-colors duration-150 bg-white w-full appearance-none"
        >
          <option value="">Seleccioná una opción</option>
          {tiposConsulta.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50">
          Mensaje
        </span>
        <textarea
          rows={5}
          required
          placeholder="Contanos en qué podemos ayudarte..."
          value={form.mensaje}
          onChange={(e) => set("mensaje", e.target.value)}
          className="border border-[#0a0a0a] px-4 py-3 font-ibm text-sm outline-none focus:border-[#c8302a] transition-colors duration-150 bg-white resize-none"
        />
      </label>

      <button
        type="submit"
        className="px-6 py-3.5 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest hover:scale-[0.97] transition-transform duration-150 cursor-pointer mt-2"
      >
        Enviar mensaje →
      </button>
    </form>
  );
}
