import type { Metadata } from "next";
import Image from "next/image";
import { restaurante } from "@/data/restaurante";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Reservas",
  description:
    "Reserva tu mesa en El Soportal Pedraza. Reservas exclusivamente por teléfono: 921 509 826. Asador de cordero lechal en la Plaza Mayor de Pedraza.",
};

export default function ReservasPage() {
  const { contacto, direccion, redesSociales } = restaurante;

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end" aria-label="Reservas">
        <Image
          src="/img/mesa-restaurante-vistas-plaza-mayor-pedraza.jpg"
          alt="Mesa preparada en El Soportal con vistas a la Plaza Mayor de Pedraza"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-12 w-full">
          <h1 className="font-serif text-4xl md:text-5xl text-white">Reservas</h1>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24 pb-32 md:pb-24">

        {/* CTA principal */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-4">Reserva tu mesa</p>
          <h2 className="section-title mb-6">Llámanos directamente</h2>
          <p className="text-brand-dark/70 leading-relaxed mb-8 max-w-lg mx-auto">
            Las reservas se realizan exclusivamente por teléfono. Nuestro equipo te atenderá y te confirmará disponibilidad, mesa y cualquier detalle especial que necesites.
          </p>

          <div className="flex gap-3">
            <a
              href={`https://wa.me/${contacto.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20reservar%20una%20mesa%20en%20El%20Soportal.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-brand-dark  text-brand-cream py-4 text-sm font-bold tracking-wide uppercase"
              aria-label="Enviar mensaje por WhatsApp"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <a
              href={`tel:${contacto.telefonoRaw}`}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-warm text-brand-dark btn-outline py-4 text-sm font-bold tracking-wide uppercase"
              aria-label={`Llamar al ${contacto.telefono}`}
            >
              <PhoneIcon /> Reservar
            </a>
          </div>

          <p className="text-brand-dark/40 text-xs mt-4">
            {direccion.calle} · {direccion.localidad} · {direccion.provincia}
          </p>
        </div>

        {/* Política / condiciones */}
        <section aria-labelledby="condiciones-title" className="mb-12">
          <h2 id="condiciones-title" className="font-serif text-2xl text-brand-dark mb-6">Política de reservas</h2>
          <ul className="space-y-4">
            {[
              { titulo: "Solo por teléfono", texto: "No disponemos de sistema de reservas online. Llama al " + contacto.telefono + " para confirmar tu mesa." },
              { titulo: "Grupos y eventos", texto: "Para grupos de más de 10 personas o eventos especiales, consúltanos con antelación suficiente." },
              { titulo: "Temporada y disponibilidad", texto: "Algunos platos son de temporada. Pregúntanos al reservar sobre disponibilidad de platos específicos." },
              { titulo: "Ubicación", texto: `${direccion.calle}, ${direccion.localidad} (${direccion.provincia}). Estacionamiento en los alrededores de la Plaza Mayor.` },
            ].map((c) => (
              <li key={c.titulo} className="flex gap-4 items-start border-b border-brand-cream pb-4 last:border-0">
                <div className="shrink-0 w-2 h-2 rounded-full bg-brand-olive mt-2" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-brand-dark block mb-0.5">{c.titulo}</span>
                  <span className="text-brand-dark/70 text-sm leading-relaxed">{c.texto}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Redes sociales */}
        <div className="text-center border-t border-brand-cream pt-8">
          <p className="text-brand-dark/60 text-sm mb-3">Síguenos para ver el día a día del restaurante</p>
          <a
            href={redesSociales.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-olive hover:underline text-sm font-medium"
          >
            Instagram {redesSociales.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}

