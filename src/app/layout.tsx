import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTAFlotante from "@/components/CTAFlotante";
import { restaurante } from "@/data/restaurante";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.restauranteelsoportaladomicilio.com"),
  title: {
    default: restaurante.seo.titulo,
    template: `%s | El Soportal Pedraza`,
  },
  description: restaurante.seo.descripcion,
  keywords: [...restaurante.seo.keywords],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://www.restauranteelsoportaladomicilio.com",
    siteName: "Restaurante El Soportal Pedraza",
    title: restaurante.seo.titulo,
    description: restaurante.seo.descripcion,
    images: [{ url: "/img/cordero-lechal-asado-horno-lena.jpg", width: 1200, height: 800, alt: "Cordero lechal asado en horno de leña — El Soportal Pedraza" }],
  },
  twitter: {
    card: "summary_large_image",
    title: restaurante.seo.titulo,
    description: restaurante.seo.descripcion,
    images: ["/img/cordero-lechal-asado-horno-lena.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/img/logo.png",
    apple: "/img/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurante.nombre,
  image: "https://www.restauranteelsoportaladomicilio.com/img/fachada-restaurante-el-soportal-pedraza.jpg",
  url: "https://www.restauranteelsoportaladomicilio.com",
  telephone: restaurante.contacto.telefonoRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: restaurante.direccion.calle,
    addressLocality: restaurante.direccion.localidad,
    addressRegion: restaurante.direccion.provincia,
    postalCode: restaurante.direccion.cp,
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: restaurante.direccion.coordenadas.lat,
    longitude: restaurante.direccion.coordenadas.lng,
  },
  servesCuisine: ["Spanish", "Castilian", "Traditional"],
  priceRange: "€€",
  sameAs: [restaurante.redesSociales.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-dark focus:text-brand-warm">
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CTAFlotante />
      </body>
    </html>
  );
}
