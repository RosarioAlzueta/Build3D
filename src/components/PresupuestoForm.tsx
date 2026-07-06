"use client";

import { useState } from "react";

interface FormData {
  nombre: string;
  whatsapp: string;
  email: string;
  tipoUsuario: string;
  tipoPieza: string;
  descripcion: string;
  cantidad: string;
  tieneOriginal: string;
  usos: string[];
  materiales: string[];
  archivos: File[];
  urgencia: string;
}

const initial: FormData = {
  nombre: "",
  whatsapp: "",
  email: "",
  tipoUsuario: "",
  tipoPieza: "",
  descripcion: "",
  cantidad: "1",
  tieneOriginal: "",
  usos: [],
  materiales: [],
  archivos: [],
  urgencia: "",
};

const tiposUsuario = ["Particular", "Taller mecánico", "Empresa", "Diseñador"];
const tiposPieza = ["Autoparte", "Industrial", "Prototipo", "Personalizada", "No sé"];
const cantidades = ["1", "2–5", "6–10", "11–50", "50+"];
const tieneOriginalOpts = [
  "Sí, tengo la pieza original",
  "Tengo fotos y medidas",
  "Solo la descripción",
];
const usoOpts = ["Alta carga", "Calor", "Humedad", "Prototipo", "Decorativo"];
const materialOpts = ["PLA", "ABS", "PETG", "TPU", "Nylon", "Me asesorás vos"];
const urgencias = [
  { key: "express", label: "Express", sub: "48hs" },
  { key: "normal", label: "Normal", sub: "5–7 días" },
  { key: "sinApuro", label: "Sin apuro", sub: "A convenir" },
];

function toggle(arr: string[], val: string) {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex gap-0 mb-10">
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <div
          key={n}
          className="flex-1 h-[3px] transition-colors duration-300"
          style={{ backgroundColor: n <= step ? "#0a0a0a" : "#e5e5e5" }}
        />
      ))}
    </div>
  );
}

function SelectButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-3 min-h-[44px] border font-ibm text-[11px] uppercase tracking-widest transition-colors duration-150 cursor-pointer"
      style={{
        borderColor: "#0a0a0a",
        backgroundColor: active ? "#0a0a0a" : "transparent",
        color: active ? "#ffffff" : "#0a0a0a",
      }}
    >
      {label}
    </button>
  );
}

export function PresupuestoForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initial);
  const [submitted, setSubmitted] = useState(false);

  const total = 5;

  function set<K extends keyof FormData>(key: K, val: FormData[K]) {
    setData((d) => ({ ...d, [key]: val }));
  }

  function handleSubmit() {
    const msg = encodeURIComponent(
      `Hola BUILD.3D! Quiero un presupuesto.\n\n` +
        `👤 Nombre: ${data.nombre}\n` +
        `📱 WhatsApp: ${data.whatsapp}\n` +
        `📧 Email: ${data.email}\n` +
        `🏷️ Tipo: ${data.tipoUsuario}\n\n` +
        `🔧 Pieza: ${data.tipoPieza}\n` +
        `📝 Descripción: ${data.descripcion}\n` +
        `📦 Cantidad: ${data.cantidad}\n\n` +
        `🧱 Materiales: ${data.materiales.join(", ") || "Sin especificar"}\n` +
        `⚡ Usos: ${data.usos.join(", ") || "Sin especificar"}\n\n` +
        `🚀 Urgencia: ${data.urgencia}`
    );
    setSubmitted(true);
    setTimeout(() => {
      window.open(`https://wa.me/5492915060651?text=${msg}`, "_blank");
    }, 800);
  }

  if (submitted) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center text-center py-20">
        <div className="w-12 h-12 bg-[#0a0a0a] mb-8 flex items-center justify-center">
          <span className="text-white text-xl">✓</span>
        </div>
        <h2 className="font-syne text-2xl text-[#0a0a0a] mb-3" style={{ letterSpacing: "-0.02em" }}>
          ¡Consulta enviada!
        </h2>
        <p className="font-ibm text-xs text-[#0a0a0a]/50 leading-relaxed max-w-sm">
          Te abrimos WhatsApp para continuar la conversación. Si no se abrió automáticamente,
          escribinos al{" "}
          <a href="https://wa.me/5492915060651" className="text-[#0a0a0a] underline">
            +54 9 291 506-0651
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <ProgressBar step={step} total={total} />

      {/* Step 1 — Tus datos */}
      {step === 1 && (
        <div>
          <h2
            className="font-syne text-xl text-[#0a0a0a] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Tus datos
          </h2>
          <div className="flex flex-col gap-4 mb-8">
            {[
              { key: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre completo" },
              {
                key: "whatsapp",
                label: "WhatsApp",
                type: "tel",
                placeholder: "+54 9 291 506-0651",
              },
              { key: "email", label: "Email", type: "email", placeholder: "tu@email.com" },
            ].map((f) => (
              <label key={f.key} className="flex flex-col gap-1.5">
                <span className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50">
                  {f.label}
                </span>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={data[f.key as keyof FormData] as string}
                  onChange={(e) => set(f.key as keyof FormData, e.target.value as never)}
                  className="border border-[#0a0a0a] px-4 py-3 font-ibm text-sm outline-none focus:border-[#c8302a] transition-colors duration-150 bg-white w-full"
                />
              </label>
            ))}
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-2">
                Tipo de usuario
              </p>
              <div className="flex flex-wrap gap-2">
                {tiposUsuario.map((t) => (
                  <SelectButton
                    key={t}
                    label={t}
                    active={data.tipoUsuario === t}
                    onClick={() => set("tipoUsuario", t)}
                  />
                ))}
              </div>
            </div>
          </div>
          <NavButtons
            step={step}
            total={total}
            onNext={() => setStep(2)}
            disabled={!data.nombre || !data.whatsapp || !data.email || !data.tipoUsuario}
          />
        </div>
      )}

      {/* Step 2 — La pieza */}
      {step === 2 && (
        <div>
          <h2
            className="font-syne text-xl text-[#0a0a0a] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            La pieza
          </h2>
          <div className="flex flex-col gap-6 mb-8">
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-2">
                Tipo de pieza
              </p>
              <div className="flex flex-wrap gap-2">
                {tiposPieza.map((t) => (
                  <SelectButton
                    key={t}
                    label={t}
                    active={data.tipoPieza === t}
                    onClick={() => set("tipoPieza", t)}
                  />
                ))}
              </div>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50">
                Descripción
              </span>
              <textarea
                rows={4}
                placeholder="Describí la pieza con el mayor detalle posible. Medidas, función, en qué equipo se usa..."
                value={data.descripcion}
                onChange={(e) => set("descripcion", e.target.value)}
                className="border border-[#0a0a0a] px-4 py-3 font-ibm text-sm outline-none focus:border-[#c8302a] transition-colors duration-150 bg-white resize-none"
              />
            </label>
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-2">
                Cantidad
              </p>
              <div className="flex flex-wrap gap-2">
                {cantidades.map((c) => (
                  <SelectButton
                    key={c}
                    label={c}
                    active={data.cantidad === c}
                    onClick={() => set("cantidad", c)}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-2">
                ¿Tenés la pieza original?
              </p>
              <div className="flex flex-wrap gap-2">
                {tieneOriginalOpts.map((o) => (
                  <SelectButton
                    key={o}
                    label={o}
                    active={data.tieneOriginal === o}
                    onClick={() => set("tieneOriginal", o)}
                  />
                ))}
              </div>
            </div>
          </div>
          <NavButtons
            step={step}
            total={total}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
            disabled={!data.tipoPieza || !data.descripcion}
          />
        </div>
      )}

      {/* Step 3 — Material y uso */}
      {step === 3 && (
        <div>
          <h2
            className="font-syne text-xl text-[#0a0a0a] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Material y uso
          </h2>
          <div className="flex flex-col gap-6 mb-8">
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-1">
                Uso de la pieza
              </p>
              <p className="font-ibm text-[10px] text-[#0a0a0a]/30 mb-3">Podés elegir más de uno</p>
              <div className="flex flex-wrap gap-2">
                {usoOpts.map((u) => (
                  <SelectButton
                    key={u}
                    label={u}
                    active={data.usos.includes(u)}
                    onClick={() => set("usos", toggle(data.usos, u))}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/50 mb-1">
                Material preferido
              </p>
              <p className="font-ibm text-[10px] text-[#0a0a0a]/30 mb-3">Podés elegir más de uno</p>
              <div className="flex flex-wrap gap-2">
                {materialOpts.map((m) => (
                  <SelectButton
                    key={m}
                    label={m}
                    active={data.materiales.includes(m)}
                    onClick={() => set("materiales", toggle(data.materiales, m))}
                  />
                ))}
              </div>
            </div>
          </div>
          <NavButtons
            step={step}
            total={total}
            onBack={() => setStep(2)}
            onNext={() => setStep(4)}
            disabled={data.usos.length === 0 || data.materiales.length === 0}
          />
        </div>
      )}

      {/* Step 4 — Archivos */}
      {step === 4 && (
        <div>
          <h2
            className="font-syne text-xl text-[#0a0a0a] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Archivos
          </h2>
          <div className="mb-8">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center border border-dashed border-[#0a0a0a] p-12 cursor-pointer hover:bg-[#0a0a0a]/02 transition-colors duration-150 text-center"
            >
              <span className="font-ibm text-[10px] uppercase tracking-widest text-[#0a0a0a]/40 mb-3 block">
                Arrastrá o hacé click para subir
              </span>
              <span className="font-ibm text-[10px] text-[#0a0a0a]/30 block">
                STL, OBJ, STEP, JPG, PNG, PDF — hasta 50MB
              </span>
              <input
                id="file-upload"
                type="file"
                multiple
                accept=".stl,.obj,.step,.jpg,.jpeg,.png,.pdf"
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  set("archivos", files);
                }}
              />
            </label>
            {data.archivos.length > 0 && (
              <ul className="mt-4 flex flex-col gap-2">
                {data.archivos.map((f) => (
                  <li
                    key={f.name}
                    className="font-ibm text-[11px] text-[#0a0a0a]/60 border border-[#0a0a0a]/10 px-3 py-2"
                  >
                    {f.name}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 font-ibm text-[10px] text-[#0a0a0a]/30 leading-relaxed">
              Sin archivo 3D también funciona — lo modelamos desde cero.
            </p>
          </div>
          <NavButtons
            step={step}
            total={total}
            onBack={() => setStep(3)}
            onNext={() => setStep(5)}
          />
        </div>
      )}

      {/* Step 5 — Urgencia */}
      {step === 5 && (
        <div>
          <h2
            className="font-syne text-xl text-[#0a0a0a] mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Urgencia
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-[#0a0a0a] mb-8">
            {urgencias.map((u, i) => (
              <button
                key={u.key}
                type="button"
                onClick={() => set("urgencia", u.key)}
                className={`flex flex-col items-start p-6 cursor-pointer transition-colors duration-150 border-[#0a0a0a] border-b sm:border-b-0${i < urgencias.length - 1 ? " sm:border-r" : ""}`}
                style={{
                  backgroundColor: data.urgencia === u.key ? "#0a0a0a" : "transparent",
                  color: data.urgencia === u.key ? "#ffffff" : "#0a0a0a",
                }}
              >
                <span className="font-syne text-2xl mb-2 leading-none">{u.sub}</span>
                <span className="font-ibm text-[10px] uppercase tracking-widest opacity-70">
                  {u.label}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="px-6 py-3 border border-[#0a0a0a] font-ibm text-xs uppercase tracking-widest text-[#0a0a0a] bg-transparent hover:scale-[0.97] transition-transform duration-150 cursor-pointer"
            >
              ← Volver
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!data.urgencia}
              className="flex-1 px-6 py-3 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest hover:scale-[0.97] transition-transform duration-150 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Enviar consulta →
            </button>
          </div>
          <div className="mt-4 text-center">
            <a
              href={`https://wa.me/5492915060651?text=${encodeURIComponent("Hola BUILD.3D! Quiero pedir un presupuesto.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ibm text-[11px] text-[#0a0a0a]/50 hover:text-[#0a0a0a] transition-colors duration-150 underline"
            >
              O escribinos directamente por WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function NavButtons({
  step,
  total,
  onBack,
  onNext,
  disabled = false,
}: {
  step: number;
  total: number;
  onBack?: () => void;
  onNext?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex gap-3">
      {step > 1 && onBack && (
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-[#0a0a0a] font-ibm text-xs uppercase tracking-widest text-[#0a0a0a] bg-transparent hover:scale-[0.97] transition-transform duration-150 cursor-pointer"
        >
          ← Volver
        </button>
      )}
      {step < total && onNext && (
        <button
          type="button"
          onClick={onNext}
          disabled={disabled}
          className="flex-1 px-6 py-3 bg-[#0a0a0a] text-white font-ibm text-xs uppercase tracking-widest hover:scale-[0.97] transition-transform duration-150 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Siguiente →
        </button>
      )}
    </div>
  );
}
