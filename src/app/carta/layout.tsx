import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carta",
  description:
    "Carta completa del Restaurante El Soportal: entrantes, carnes (cordero lechal, cochinillo), pescado, ensaladas y postres caseros. Cocina castellana en Pedraza.",
  openGraph: {
    title: "Carta — El Soportal Pedraza",
    description: "Entrantes, asados, pescado y postres caseros. Cocina castellana de temporada en la Plaza Mayor de Pedraza.",
    images: [{ url: "/img/entrantes-queso-croquetas-pimientos-ventresca.jpg", alt: "Entrantes de la carta de El Soportal" }],
  },
};

export default function CartaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
