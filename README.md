# El Soportal — Sitio Web

Sitio web del Restaurante El Soportal, asador tradicional en la Plaza Mayor de Pedraza (Segovia). Especialidad en cordero lechal y cochinillo asados en horno de leña.

## Stack

- **Next.js 14** — App Router, server components por defecto
- **TypeScript**
- **Tailwind CSS** — paleta de colores de marca personalizada
- **React 18**

## Estructura

```
src/
├── app/
│   ├── page.tsx              # Inicio
│   ├── carta/page.tsx        # Carta completa con filtros y modal
│   ├── menus/page.tsx        # Menú degustación
│   ├── reservas/page.tsx     # Reservas
│   └── contacto/page.tsx     # Contacto y mapa
├── components/
│   ├── Header.tsx            # Navegación sticky con menú móvil
│   ├── Footer.tsx            # Pie de página
│   ├── CTAFlotante.tsx       # Barra flotante móvil (WhatsApp + Teléfono)
│   ├── Alergenos.tsx         # Iconos y leyenda de alérgenos EU
│   └── Icons.tsx             # Iconos SVG compartidos
└── data/
    ├── restaurante.ts        # Datos del negocio (contacto, dirección, SEO)
    ├── menu.ts               # Carta completa con alérgenos e imágenes
    └── galeria.ts            # Imágenes de la galería
```

## Comandos

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar en producción
npm start

# Linter
npm run lint
```

## Paleta de marca

| Token | Uso |
|-------|-----|
| `brand-dark` | Fondo header/footer, botón principal oscuro |
| `brand-warm` | Fondo secciones claras, botón de reserva |
| `brand-warm-2` | Fondo secundario |
| `brand-cream` | Bordes, separadores |
| `brand-olive` | Subtítulos, acentos |
| `brand-gold` | Detalles decorativos (menú degustación) |
| `brand-brown` | Hover estados oscuros |

## Datos del restaurante

Toda la información del negocio está centralizada en `src/data/restaurante.ts`. Para actualizar teléfono, dirección, redes sociales o textos SEO, editar únicamente ese archivo.

La carta completa (platos, alérgenos, imágenes) está en `src/data/menu.ts`.

## Alérgenos

Los iconos siguen la normativa EU de los 14 alérgenos de declaración obligatoria. El componente `Alergenos.tsx` expone:
- `AlergenoIcono` — icono individual con tooltip
- `LeyendaAlergenos` — leyenda completa al pie de página
- `ALERGENOS_CARTA` — lista de alérgenos presentes en la carta

## Contacto

**Restaurante El Soportal**
Plaza Mayor, 7 · 40172 Pedraza · Segovia
Tel: 921 509 826
[@elsoportalpedraza](https://www.instagram.com/elsoportalpedraza/)
