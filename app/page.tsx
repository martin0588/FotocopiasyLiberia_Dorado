// app/page.tsx  (SERVER COMPONENT)
import HomeClient from "./HomeClient";
import type { Product } from "./types";

const PRODUCTS_URL =
  "https://68f1af78b36f9750dee9ee40.mockapi.io/api/v1/cursitos";

type RawProduct = Omit<Product, "price" | "isTop"> & {
  price: string | number;
  isTop: string | boolean;
};

export default async function Home() {
  const res = await fetch(PRODUCTS_URL);
  if (!res.ok) throw new Error(`No se pudo cargar el catálogo (${res.status})`);

  const rawProducts: RawProduct[] = await res.json();

  const products: Product[] = rawProducts.map((p) => ({
    ...p,
    price: Number(p.price),
    isTop: p.isTop === true || p.isTop === "true",
  }));

  return <HomeClient products={products} />;
}
