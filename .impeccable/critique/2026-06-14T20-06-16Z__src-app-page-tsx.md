---
target: src/app/page.tsx
total_score: 21
p0_count: 1
p1_count: 1
timestamp: 2026-06-14T20-06-16Z
slug: src-app-page-tsx
---
## Design Health Score — BUILD.3D Homepage

| # | Heurística | Score | Problema clave |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Sin active state en navbar, sin feedback de acciones |
| 2 | Match System / Real World | 2 | Nombres de catálogo genéricos, no hablan al usuario real |
| 3 | User Control and Freedom | 3 | Navegación clara, sin trampas |
| 4 | Consistency and Standards | 2 | #1b3fab vs #1e3878 en catálogo; whitespace-nowrap frágil |
| 5 | Error Prevention | 1 | Flujo presupuesto sin guía concreta de qué enviar |
| 6 | Recognition Rather Than Recall | 2 | Código de color del catálogo sin leyenda; materiales nunca mencionados |
| 7 | Flexibility and Efficiency | 2 | Sin búsqueda, sin filtro, sin atajos para usuario que regresa |
| 8 | Aesthetic and Minimalist Design | 3 | Sistema limpio; cuadros de color planos rompen coherencia |
| 9 | Error Recovery | 3 | Sin errores posibles en esta página |
| 10 | Help and Documentation | 1 | Sin FAQ, sin materiales, sin guía del proceso |
| **Total** | | **21/40** | **Acceptable** |

## Anti-Patterns Verdict
Detector determinístico: salida limpia []. Cero anti-patrones. Design system correctamente implementado.
LLM: sistema pasa el test. El catálogo con cuadros de color sólido es el único tell visible.

## Priority Issues

**[P0] Sin evidencia visual del trabajo real** — catálogo muestra 6 cuadros de color sólido. Destruye confianza para ambos perfiles de usuario.

**[P1] Sin especificación de materiales en ningún lugar** — PLA, PETG, ASA, Nylon, TPU no se mencionan. Dealbreaker para talleres mecánicos.

**[P2] H1 nombra la categoría, no el valor diferencial** — "DISEÑO. FABRICACIÓN. 3D." no responde "¿pueden hacer lo que necesito?"

**[P2] Step 01 deja al usuario sin instrucciones concretas** — "Cuantos más detalles, mejor" sin especificar cuáles.

**[P3] Código de color de catálogo sin documentar y fuera de spec** — #f5c900 vs #e8c018, #1b3fab vs #1e3878. Sin leyenda.

## Persona Red Flags
- Jordan: cuadros de color no permiten confirmar que fabrican lo que necesita. Abandona.
- Casey: catálogo en mobile = cuadros 2-col con texto 10px ilegible. Hero sin anclaje visual.
- El Taller: sin materiales, sin tolerancias. No puede hacer evaluación técnica. Descarta sin contactar.
