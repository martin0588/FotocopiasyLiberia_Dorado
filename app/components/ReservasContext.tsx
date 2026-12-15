"use client";
import React, { createContext, useContext } from "react";
import { useStoredList } from "./useStoredList";
import type { Product } from "../types";

export type ReservaProducto = Product & { qty: number };

export type Reserva = {
  id: string;
  fecha: string;
  estado: string;
  productos: ReservaProducto[];
  total: number;
  lugar: string;
  direccion: string;
};

type ReservasContextType = {
  reservas: Reserva[];
  agregarReserva: (productos: ReservaProducto[], total: number) => void;
  eliminarReserva: (id: string) => void;
};

const ReservasContext = createContext<ReservasContextType | null>(null);

export function ReservasProvider({ children }: { children: React.ReactNode }) {
  const [reservas, setReservas] = useStoredList<Reserva>("reservas");

  const agregarReserva = (productos: ReservaProducto[], total: number) => {
    // Se parte del número más alto para no repetirlo si se eliminó alguna reserva
    const ultimo = Math.max(
      0,
      ...reservas.map((r) => Number(r.id.replace("RES-", "")) || 0)
    );
    const nueva: Reserva = {
      id: "RES-" + String(ultimo + 1).padStart(3, "0"),
      fecha: new Date().toLocaleDateString(),
      estado: "Reservado",
      productos,
      total,
      lugar: "Papelería DORADO",
      direccion: "Av. Principal #123, Centro, La Paz",
    };

    setReservas((prev) => [...prev, nueva]);
  };

  const eliminarReserva = (id: string) =>
    setReservas((prev) => prev.filter((r) => r.id !== id));

  return (
    <ReservasContext.Provider value={{ reservas, agregarReserva, eliminarReserva }}>
      {children}
    </ReservasContext.Provider>
  );
}

export function useReservas() {
  const ctx = useContext(ReservasContext);
  if (!ctx) {
    throw new Error("useReservas debe usarse dentro de ReservasProvider");
  }
  return ctx;
}
