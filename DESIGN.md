---
name: BUILD.3D
description: Fabricación 3D de precisión — repuestos y piezas a medida en Argentina
colors:
  red-signal: "#c8302a"
  ink: "#0a0a0a"
  gold-alert: "#e8c018"
  navy-tech: "#1e3878"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Syne, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Syne, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Syne, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.3em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "80px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
---

# Design System: BUILD.3D

## 1. Overview

**Creative North Star: "El Calibre de Precisión"**

BUILD.3D es un especialista, no una fábrica. El diseño refleja esa diferencia: sin adornos, sin promesas vagas, sin efectos que no justifiquen su presencia. Cada elemento existe porque cumple una función. La paleta es austera — tinta, papel, un rojo de señal — y la tipografía contrasta dos registros opuestos: Syne en peso máximo para lo que se declara, IBM Plex Mono para lo que se describe. La tensión entre ambos es intencional: lo monoespaciado habla de máquinas y especificaciones técnicas; el display en bold habla del resultado físico que se entrega.

El sistema usa bordes como estructura principal. No hay sombras, no hay degradados, no hay superficies elevadas. Las divisiones son cortes: línea de 1px, `#0a0a0a`, que separa secciones como lo haría una guía de precisión. El rojo aparece en puntos exactos — un acento por sección, nunca decorativo — para marcar donde hay una decisión a tomar o un dato clave a retener.

Este sistema rechaza explícitamente dos estéticas: la del SaaS genérico (paletas pasteles, ilustraciones isométricas, sans-serif lavado) y la del catálogo industrial anticuado (tablas densas, gris dominante, sensación de PDF de los 90s). El territorio correcto es la mesada del especialista: funcional, ordenada, con herramientas en su lugar exacto.

**Key Characteristics:**
- Tipografía como jerarquía principal (peso y contraste de familia antes que color)
- Bordes como sistema estructural, no decorativo
- Rojo usado una sola vez por pantalla como punto de foco
- Esquinas a 90°, sin suavizados
- Animaciones de scroll discretas; sin coreografía de marketing
- Voz argentina, sin traducir

## 2. Colors: La Paleta del Especialista

Cuatro colores con roles exactos. Ninguno es intercambiable.

### Primary
- **Rojo Señal** (`#c8302a`): El acento de Build3D. Aparece en el highlight de la palabra clave del hero, en el hover de links de acción, y en el sufijo ".3D" de la marca. Una sola instancia por sección. Su escasez es su poder — si aparece, es porque hay algo importante.

### Secondary
- **Amarillo Alerta** (`#e8c018`): Color de soporte en la animación de glitch del CTA. No aparece como color de UI en reposo; existe en la capa de motion para reforzar la energía del CTA principal. No usar en textos estáticos ni fondos.

### Tertiary
- **Azul Técnico** (`#1e3878`): Tercer color del ciclo de glitch. Mismo rol que el amarillo: pertenece al sistema de animación, no a la UI estática. Si se necesita un color de categoría o tag en el catálogo, puede incorporarse como variante de superficie.

### Neutral
- **Tinta Carbono** (`#0a0a0a`): El color base. Texto cuerpo, bordes, fondos invertidos (footer, navbar CTA, sección CTA). No es negro puro — tiene la calidez suficiente para no verse impreso en pantalla.
- **Papel** (`#ffffff`): El fondo. Sin tinte, sin temperatura. El blanco limpio contrasta con la tinta y permite que el rojo funcione como señal, no como ruido.

### Named Rules
**La Regla del Acento Único.** El Rojo Señal aparece en un solo lugar por sección visible. Dos instancias de rojo en pantalla lo neutralizan como señal. Si hay dudas sobre cuál elemento acenta, el CTA siempre gana.

**La Regla de No Inventar.** Amarillo y Azul existen para el glitch del CTA. No extenderlos a botones, tags, o estados sin razón explícita. El sistema es austero por diseño.

## 3. Typography

**Display Font:** Syne 800 (Google Fonts, Latin subset)
**Body / Label / UI Font:** IBM Plex Mono 400 / 500 (Google Fonts, Latin subset)

**Character:** Un contraste de registros. Syne en peso máximo grita el resultado — la pieza, el servicio, el número. IBM Plex Mono susurra la especificación técnica en voz de máquina. La combinación evita el territorio del "diseño moderno genérico" porque el peso extremo de Syne y la literalidad del Mono no son comunes juntos fuera de contextos de ingeniería y fabricación.

### Hierarchy
- **Display** (Syne 800, `clamp(3rem, 7vw, 5.5rem)`, `leading-none`, `tracking-[-0.03em]`): Titular principal del hero. Máximo una instancia por página. Todo en mayúsculas.
- **Headline** (Syne 800, `clamp(2rem, 5vw, 3.5rem)`, `leading-none`, `tracking-[-0.03em]`): Títulos de sección tipo "CATÁLOGO", "¿NECESITÁS UNA PIEZA?". También mayúsculas.
- **Title** (Syne 800, `1.25rem`, `leading-tight`, `tracking-[-0.02em]`): Nombres de servicio, títulos de card, subencabezados dentro de sección. Pueden ser mixtos.
- **Body** (IBM Plex Mono 400, `1.125rem`, `leading-relaxed`): Descripciones de servicio, párrafos explicativos. Máximo 65ch de ancho para lectura cómoda.
- **Label** (IBM Plex Mono 400, `0.625rem–1rem`, `uppercase`, `tracking-[0.3em]`): Categorías, números de paso, kickers de navegación, texto de botón. Siempre uppercase con tracking amplio.

### Named Rules
**La Regla del Mono Para Todo Lo Técnico.** Cualquier dato que sea una especificación — medidas, plazos, precios, cantidades — va en IBM Plex Mono aunque esté en un contexto visual. La fuente monoespaciada hace que los datos se lean como datos, no como marketing.

**La Regla del Peso Máximo.** Syne solo se usa en 800. No hay variante "regular" o "light" de Syne en este sistema — el contraste con el Mono funciona justamente porque Syne siempre está en su peso extremo.

## 4. Elevation

Este sistema es completamente plano. No hay `box-shadow`, no hay `blur`, no hay superficies flotantes. La profundidad se comunica exclusivamente a través de tres mecanismos:

1. **Contraste de fondo**: secciones claras (blanco) alternando con secciones invertidas (tinta `#0a0a0a`) crean ritmo vertical sin elevar ninguna superficie.
2. **Bordes estructurales**: líneas de `1px solid #0a0a0a` separan secciones, dividen grillas y delimitan componentes. Son cortes, no marcos decorativos.
3. **Grilla de fondo**: el hero usa un background-image con líneas al 5% de opacidad en grilla de 40px. Textura sutil que remite a papel cuadriculado técnico. Solo en el hero.

**La Regla Sin Sombras.** Ningún componente tiene `box-shadow` en estado de reposo ni en hover. Si un elemento necesita "levantarse", la respuesta correcta es cambiar el fondo o el borde, no agregar sombra.

## 5. Components

### Buttons

El botón de Build3D se siente como una tecla de teclado mecánico: sólido, sin ambigüedad, responde con precisión.

- **Shape:** Sin bordes redondeados (0px). Esquinas a 90° en todos los estados.
- **Primary** (Pedir presupuesto, Ver catálogo): fondo Tinta Carbono (`#0a0a0a`), texto Papel (`#ffffff`), padding `14px 24px`, IBM Plex Mono text-xs uppercase tracking-widest.
- **Hover / Active:** `transform: scale(0.97)`, `transition: 150ms`. El botón "se hunde" levemente — como presionar físicamente. Sin cambio de color.
- **Ghost:** fondo transparente, borde `1px solid #0a0a0a`, texto Tinta Carbono. Mismo padding y tipografía. Hover: mismo scale(0.97).
- **Nunca:** gradientes en botones, border-radius mayor a 0, sombras en hover, texto en mixed-case.

### Navigation

- **Header sticky:** fondo blanco, borde inferior `1px solid #0a0a0a`, altura 64px (h-16), z-40.
- **Links:** IBM Plex Mono text-xs uppercase tracking-widest, color tinta. Hover: `opacity: 0.5`, transición 150ms. Sin underline, sin subrayado animado.
- **CTA de navbar:** idéntico al botón Primary pero con padding reducido (`10px 20px`).
- **Mobile:** menú colapsable (NavbarMobile); misma familia tipográfica y tratamiento de color.

### Grid Cards / Secciones

Build3D no usa "cards" en el sentido convencional (superficie con sombra y radio). Las unidades de contenido son **celdas de grilla delimitadas por bordes**.

- **Estructura:** grilla CSS con `border-top border-left` en el contenedor, `border-bottom border-right` en cada celda. Resultado: una cuadrícula de líneas continuas sin espacios entre celdas.
- **Fondo:** siempre el mismo que la sección padre (blanco o tinta). Sin variación de superficie.
- **Padding interno:** `p-8` o `p-10` (32px / 40px).
- **Hover:** ninguno en estado actual. Si se agrega interactividad, usar cambio de fondo sutil (`bg-[#0a0a0a]/5`), nunca sombra.

### Forms / Inputs

- **Estilo:** borde `1px solid #0a0a0a`, fondo blanco, sin radio. Padding `12px 16px`.
- **Focus:** borde `2px solid #0a0a0a` (el borde se engrosa, no cambia de color).
- **Error:** borde `1px solid #c8302a`, texto de error en IBM Plex Mono text-xs en `#c8302a`.
- **Labels:** IBM Plex Mono text-xs uppercase tracking-[0.2em], color `#0a0a0a`.
- **Placeholder:** mismo color que label pero al 40% de opacidad.

### Ticker (componente distintivo)

Banda horizontal de texto en movimiento entre secciones. IBM Plex Mono uppercase, texto `#0a0a0a` sobre fondo blanco o el inverso. Velocidad constante, sin aceleración. Separador entre items: `·` o `/`. No interrumpe el flujo de lectura — es un respiradero entre secciones densas.

### WhatsApp FAB

Botón flotante anclado inferior-derecha. Verde WhatsApp sobre fondo circular. Es el único elemento con `border-radius` distinto de 0 (circular). Excepción deliberada: es un componente de plataforma externa, su forma no es negociable. Mantenerse alejado de este patrón en componentes propios.

## 6. Do's and Don'ts

### Do:
- **Do** usar el Rojo Señal (`#c8302a`) en una sola instancia por sección. Su efectividad depende de su escasez.
- **Do** mantener todos los bordes en `1px solid #0a0a0a`. La consistencia del grosor hace que el sistema se lea como una cuadrícula técnica, no como decoración aleatoria.
- **Do** escribir todos los textos de botón y label en uppercase con `letter-spacing: 0.3em`. El tracking amplio en Mono es la firma visual del sistema.
- **Do** respetar `prefers-reduced-motion`: la animación FadeIn retorna sin animar, el color-cycle queda congelado en rojo.
- **Do** mantener el ancho de columnas de texto en `max-w-md` o `65ch` para párrafos de cuerpo. El Mono a texto largo necesita límite de línea para ser legible.
- **Do** escribir en rioplatense argentino: "necesitás", "mandá", "tenés". El sitio no habla español neutro.

### Don't:
- **Don't** usar paletas pasteles, sans-serifs lavados, ni ilustraciones isométricas. Build3D hace objetos físicos, no software. Esto es la anti-referencia explícita del sistema.
- **Don't** usar el estilo catálogo industrial anticuado: fondos grises, tablas densas, tipografía de PDF técnico de los 90s. El sistema es contemporáneo aunque la fabricación sea manual.
- **Don't** agregar `border-radius` a ningún componente propio. Las esquinas a 90° son la firma estructural. La única excepción es el FAB de WhatsApp (componente externo).
- **Don't** usar `box-shadow` en ningún estado — reposo, hover, focus, o active. La elevación no existe en este sistema.
- **Don't** usar gradientes, `background-clip: text`, ni efectos de glassmorphism. Prohibidos en cualquier superficie.
- **Don't** poner más de una instancia del Rojo Señal en la misma sección visible. Dos instancias lo neutralizan como acento.
- **Don't** usar Amarillo Alerta (`#e8c018`) ni Azul Técnico (`#1e3878`) fuera del sistema de animación del CTA sin razón explícita confirmada.
- **Don't** usar Syne en peso distinto a 800. El contraste de registro (display extremo vs. mono técnico) requiere que Syne siempre esté en su forma más declarativa.
- **Don't** agregar métricas hero (número grande + label pequeño + stats de soporte). El patrón "500+ piezas / 48hs / 100% Argentina" existe pero debe usarse con criterio — si escala a más pantallas se convierte en cliché SaaS.
- **Don't** traducir el sitio al español neutro ni al inglés sin razón. El argentino es parte de la identidad de marca.
