import type { Metadata } from "next";
import Image from "next/image";
import { restaurante } from "@/data/restaurante";
import { WhatsAppIcon, InstagramIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con El Soportal Pedraza. Plaza Mayor, 7 · Pedraza · Segovia. Teléfono: 921 509 826. Cómo llegar, mapa y redes sociales.",
};

export default function ContactoPage() {
  const { nombre, direccion, contacto, redesSociales } = restaurante;
  const { lat, lng } = direccion.coordenadas;

  const mapQuery = encodeURIComponent(`${direccion.calle}, ${direccion.localidad}, ${direccion.provincia}`);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed&z=16`;

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end" aria-label="Contacto">
        <Image
          src="/img/fachada-restaurante-el-soportal-pedraza.jpg"
          alt="Fachada del Restaurante El Soportal en Pedraza"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-12 w-full">
          <p className="section-subtitle text-brand-cream/70 mb-2">El Soportal Pedraza</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">Contacto</h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-24 pb-32 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">

          {/* Datos de contacto */}
          <section aria-labelledby="datos-title">
            <h2 id="datos-title" className="font-serif text-2xl text-brand-dark mb-8">Datos de contacto</h2>

            <dl className="space-y-6">
              <div>
                <dt className="text-brand-olive text-xs uppercase tracking-widest mb-1">Restaurante</dt>
                <dd className="font-serif text-xl text-brand-dark">{nombre}</dd>
              </div>

              <div>
                <dt className="text-brand-olive text-xs uppercase tracking-widest mb-1">Dirección</dt>
                <dd className="text-brand-dark/80 leading-relaxed">
                  {direccion.calle}<br />
                  {direccion.cp} {direccion.localidad}<br />
                  {direccion.provincia}, {direccion.pais}
                </dd>
                <dd className="mt-2">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-olive text-sm hover:underline inline-flex items-center gap-1"
                    aria-label="Abrir ruta en Google Maps"
                  >
                    Cómo llegar → Google Maps
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-brand-olive text-xs uppercase tracking-widest mb-1">Teléfono</dt>
                <dd>
                  <a
                    href={`tel:${contacto.telefonoRaw}`}
                    className="font-serif text-3xl text-brand-dark hover:text-brand-olive transition-colors tracking-tight"
                    aria-label={`Llamar al ${contacto.telefono}`}
                  >
                    {contacto.telefono}
                  </a>
                  <p className="text-brand-dark/50 text-xs mt-1">Reservas y consultas · Solo teléfono</p>
                </dd>
              </div>

              <div>
                <dt className="text-brand-olive text-xs uppercase tracking-widest mb-1">WhatsApp</dt>
                <dd>
                  <a
                    href={`https://wa.me/${contacto.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20obtener%20informaci%C3%B3n%20sobre%20El%20Soportal.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brand-dark text-brand-warm px-4 py-2 text-sm font-semibold hover:bg-brand-brown transition-colors"
                    aria-label="Enviar mensaje por WhatsApp"
                  >
                    <WhatsAppIcon /> Enviar mensaje
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-brand-olive text-xs uppercase tracking-widest mb-1">Instagram</dt>
                <dd>
                  <a
                    href={redesSociales.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-dark hover:text-brand-olive transition-colors inline-flex items-center gap-2 text-sm"
                  >
                    <InstagramIcon /> {redesSociales.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            {/* Imagen del restaurante */}
            <div className="relative h-52 mt-10 overflow-hidden">
              <Image
                src="/img/exterior-restaurante-el-soportal-plaza-mayor.jpg"
                alt="Exterior del Restaurante El Soportal en la Plaza Mayor de Pedraza"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </section>

          {/* Mapa */}
          <section aria-labelledby="mapa-title">
            <h2 id="mapa-title" className="font-serif text-2xl text-brand-dark mb-8">Dónde estamos</h2>
            <div className="w-full h-72 md:h-96 border border-brand-cream overflow-hidden">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${nombre}`}
                aria-label={`Mapa de ubicación de ${nombre} en ${direccion.calle}, ${direccion.localidad}`}
              />
            </div>

            {/* Cómo llegar */}
            <div className="mt-8 space-y-4">
              <h3 className="font-serif text-lg text-brand-dark">Cómo llegar</h3>
              <ul className="space-y-3 text-sm text-brand-dark/70">
                <li className="flex gap-3">
                  <span className="text-brand-olive shrink-0">🚗</span>
                  <span>Desde Segovia capital: 36 km por la SG-232. Tiempo estimado: 40 minutos.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-olive shrink-0">🚗</span>
                  <span>Desde Madrid: 120 km por la A-1 hasta Cerezo de Abajo, luego SG-232. Unos 90 minutos.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-olive shrink-0">🅿️</span>
                  <span>Aparcamiento gratuito disponible en los accesos al casco histórico de Pedraza.</span>
                </li>
              </ul>
              <p className="text-xs text-brand-dark/40 italic mt-4 border-t border-brand-cream pt-4">
                Abierto todos los días de 13:30 a 16:00 y de 20:30 a 22:00.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

