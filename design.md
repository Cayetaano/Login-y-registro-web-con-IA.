# Sistema de Diseño - Aplicación Web

## 1. Paleta de Colores
- **Fondo principal:** `#F8FAFC`
- **Superficie (tarjetas/formularios):** `#FFFFFF`
- **Color primario (botones/enlaces):** `#2563EB` (Hover: `#1D4ED8`)
- **Color secundario:** `#64748B`
- **Texto principal:** `#0F172A`
- **Texto secundario / placeholders:** `#64748B`
- **Bordes:** `#CBD5E1`
- **Estados:**
  - Éxito: `#16A34A`
  - Error: `#DC2626` (Fondo suave error: `#FEF2F2`)

## 2. Tipografía y Jerarquía
- **Familia tipográfica:** `'Inter', system-ui, -apple-system, sans-serif`
- **Título principal (H1):** `1.75rem` (28px), peso `700`, interlineado `1.2`
- **Subtítulos / Descripciones:** `0.95rem` (15px), peso `400`, color texto secundario
- **Etiquetas (Labels):** `0.875rem` (14px), peso `600`
- **Texto de ayuda / Error:** `0.8rem` (13px), peso `500`

## 3. Espaciado, Bordes y Sombras
- **Ancho máximo tarjeta Login:** `420px`
- **Ancho máximo tarjeta Registro:** `600px`
- **Padding interno tarjeta:** `2rem` (desktop), `1.25rem` (móvil)
- **Separación entre campos:** `1rem`
- **Radio de borde (Inputs y Botones):** `8px`
- **Radio de borde (Tarjetas):** `12px`
- **Sombra de tarjetas:** `0 10px 25px -5px rgba(0, 0, 0, 0.08)`

## 4. Componentes y Estados
- **Inputs:** Altura `44px`, padding `0 12px`, borde `1px solid #CBD5E1`.
  - *Focus:* Borde `#2563EB` y anillo exterior `0 0 0 3px rgba(37, 99, 235, 0.15)`.
  - *Error:* Borde `#DC2626` y fondo `#FEF2F2`.
  - *Disabled:* Fondo `#F1F5F9`, cursor `not-allowed`.
- **Botones primarios:** Altura `46px`, ancho `100%`, texto blanco, peso `600`, transición `0.2s ease`.
- **Iconos:** SVG lineales (estilo Lucide/Heroicons) de `20x20px`, trazo `1.75px`, ubicados dentro de los inputs (ej. ojo para mostrar/ocultar contraseña).

## 5. Responsive
- Breakpoint móvil: `< 640px`. Los campos en dos columnas del registro (Nombre/Apellidos, Contraseña/Repetir) pasan a una sola columna (`grid-template-columns: 1fr`).