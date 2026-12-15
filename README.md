# Fotocopias y Librería Dorado

Aplicación web para la tienda Fotocopias y Librería Dorado: catálogo de productos, carrito, reservas y contacto.

**[Ver demo en vivo](https://martin0588.github.io/libreria-dorado/)**

<img src="docs/catalogo.png" alt="Catálogo en el móvil" width="320">

## Funcionalidades

- Catálogo de productos con búsqueda y filtros
- Favoritos y carrito, con 5 % de descuento desde 5 productos
- Reservas de productos y solicitudes personalizadas
- Notificaciones
- Página de contacto
- Navegación inferior (mobile-first)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Estado compartido vía React Context (`CartContext`, `FavoritesContext`, `ReservasContext`)
- Catálogo servido por [MockAPI](https://mockapi.io); favoritos y reservas se guardan en el navegador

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
├── page.tsx          Carga el catálogo
├── HomeClient.tsx    Navegación entre vistas
├── reservasc/        Página de reservas
├── components/       Vistas, tarjetas y contextos
└── types.tsx         Tipos compartidos
```

## Equipo

Proyecto desarrollado en equipo. Consulta la lista de [contribuidores](https://github.com/martin0588/libreria-dorado/graphs/contributors).
