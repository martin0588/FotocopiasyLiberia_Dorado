# Fotocopias y Librería Dorado

Aplicación web para la tienda Fotocopias y Librería Dorado: catálogo de productos, cotización de servicios, reservas y contacto.

## Funcionalidades

- Catálogo de productos con búsqueda y filtros
- Favoritos y carrito de compra
- Cotización de servicios
- Sistema de reservas
- Notificaciones
- Página de empresa y contacto
- Navegación inferior (mobile-first)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Estado compartido vía React Context (`CartContext`, `FavoritesContext`, `ReservasContext`)

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run lint    # eslint
```

## Estructura

```
app/
├── components/       # UI: Header, BottomNav, ProductsGrid, ProductCard,
│                      #  Buscar, Carrito, Reserva(s), Cotizar, Notificaciones,
│                      #  Favorito, Contactanos, Empresa, FiltersBar
├── page.tsx           # Home
├── HomeClient.tsx
├── reservasc/         # Página de reservas
└── types.tsx
```
