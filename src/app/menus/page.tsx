import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { menu } from "@/data/menu";
import { restaurante } from "@/data/restaurante";
import { AlergenoIcono, LeyendaAlergenos, ALERGENOS_CARTA } from "@/components/Alergenos";
import { PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Menús",
  description:
    "Menú degustación del Restaurante El Soportal: entrantes para compartir, cordero lechal asado en horno de leña y postres caseros. Mínimo 2 personas. Reservas: 921 509 826.",
  openGraph: {
    title: "Menú Degustación — El Soportal Pedraza",
    description: "Menú degustación con cordero lechal asado en horno de leña. Mínimo 2 personas. Pedraza, Segovia.",
    images: [{ url: "/img/cordero-lechal-asado-horno-lena.jpg", alt: "Cordero lechal asado" }],
  },
};

export default function MenusPage() {
  const degustacion = menu.secciones.find((s) => s.nombre === "MENÚ DEGUSTACIÓN");
  const { contacto } = restaurante;

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end" aria-label="Menú degustación">
        <Image
          src="/img/cordero-lechal-asado-horno-lena.jpg"
          alt="Cordero lechal asado en horno de leña — Menú degustación El Soportal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-12 w-full">
          <p className="section-subtitle text-brand-cream/70 mb-2">El Soportal Pedraza</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">Menús</h1>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24 pb-32 md:pb-24">

        {/* MENÚ DEGUSTACIÓN */}
        {degustacion && (
          <section aria-labelledby="degustation-title">
            <div className="text-center mb-14">
              <p className="section-subtitle mb-3">Para los que quieren la experiencia completa</p>
              <h2 id="degustation-title" className="section-title mb-4">Menú Degustación</h2>
              {/* Ornamento decorativo */}
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-12 bg-brand-gold/50" />
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M7 0L8.5 5.5H14L9.5 8.5L11 14L7 11L3 14L4.5 8.5L0 5.5H5.5L7 0Z" fill="#968653" opacity="0.6"/>
                </svg>
                <div className="h-px w-12 bg-brand-gold/50" />
              </div>
              <p className="text-brand-olive text-base">{degustacion.descripcion}</p>
            </div>

            {/* Platos */}
            <div className="relative mb-14">
              {/* Línea conectora vertical */}
              <div className="absolute left-[1.75rem] top-10 bottom-10 w-px bg-brand-cream" aria-hidden="true" />

              <div className="space-y-0">
                {degustacion.platos.map((plato, i) => (
                  <div
                    key={plato.nombre}
                    className="flex gap-6 items-start py-6 group"
                  >
                    {/* Número */}
                    <div className="relative shrink-0 z-10">
                      <div className="w-14 h-14 rounded-full bg-brand-warm-2 border-2 border-brand-gold/40 flex items-center justify-center group-hover:border-brand-gold group-hover:bg-brand-warm transition-all duration-300">
                        <span className="font-serif text-brand-gold text-xl leading-none">{i + 1}</span>
                      </div>
                    </div>
                    {/* Contenido */}
                    <div className="flex-1 pt-3">
                      <h3 className="font-serif text-xl md:text-2xl text-brand-dark mb-1">{plato.nombre}</h3>
                      {plato.nota && (
                        <p className="text-brand-olive text-xs uppercase tracking-widest mb-1.5">{plato.nota}</p>
                      )}
                      {plato.items ? (
                        <ul className="mt-1 space-y-1.5">
                          {plato.items.map((item) => (
                            <li key={item.nombre} className="flex flex-wrap items-center gap-1.5">
                              <span className="text-brand-dark/60 text-sm">{item.nombre}</span>
                              {item.alergenos?.map((a) => (
                                <AlergenoIcono key={a} alergeno={a} />
                              ))}
                            </li>
                          ))}
                        </ul>
                      ) : plato.descripcion ? (
                        <p className="text-brand-dark/60 text-sm leading-relaxed mt-1">{plato.descripcion}</p>
                      ) : null}
                      {plato.alergenos && plato.alergenos.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {plato.alergenos.map((a) => (
                            <AlergenoIcono key={a} alergeno={a} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info adicional */}
            <div className="bg-brand-warm-2 border border-brand-cream p-6 md:p-8 mb-12">
              <h3 className="font-serif text-lg text-brand-dark mb-4">Información del menú</h3>
              <ul className="space-y-2 text-sm text-brand-dark/70">
                <li className="flex gap-2"><CheckIcon />Mínimo 2 personas</li>
                <li className="flex gap-2"><CheckIcon />Bebida no incluida</li>
                <li className="flex gap-2"><CheckIcon />Precio por persona: 36€</li>
                <li className="flex gap-2"><CheckIcon />Reservas exclusivamente por teléfono</li>
              </ul>
            </div>
          </section>
        )}

        {/* Imagen del horno */}
        <div className="relative h-64 md:h-80 overflow-hidden mb-12">
          <Image
            src="/img/lena-cazuelas-barro-horno-asador.jpg"
            alt="Leña y cazuelas de barro en el horno asador"
            fill
            sizes="(max-width: 900px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        {/* Menús de grupo — aviso */}
        <section className="border border-brand-cream bg-white p-8 mb-12" aria-labelledby="grupos-title">
          <h2 id="grupos-title" className="font-serif text-2xl text-brand-dark mb-3">Grupos y eventos</h2>
          <p className="text-brand-dark/70 text-sm leading-relaxed mb-4">
            ¿Celebras un cumpleaños, comunión, reunión de empresa u otro evento? Consúltanos disponibilidad de la sala privada y opciones de menú para grupos.
          </p>
          <a href={`tel:${contacto.telefonoRaw}`} className="btn-primary">
            <PhoneIcon /> Consultar grupos: {contacto.telefono}
          </a>
        </section>

        {/* Leyenda alérgenos */}
        <LeyendaAlergenos alergenos={ALERGENOS_CARTA} />

        {/* CTA carta */}
        <div className="text-center mt-12">
          <Link href="/carta" className="btn-outline">Ver carta completa →</Link>
        </div>
      </div>
    </>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-brand-olive mt-0.5" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

