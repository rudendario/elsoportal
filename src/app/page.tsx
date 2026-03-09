import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { restaurante } from "@/data/restaurante";
import { galeria } from "@/data/galeria";
import { PhoneIcon, WhatsAppIcon, InstagramIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Asador de Cordero Lechal en Pedraza | El Soportal",
  description:
    "Restaurante El Soportal en la Plaza Mayor de Pedraza. Cordero lechal y cochinillo asados en horno de leña. Reservas: 921 509 826.",
};

export default function HomePage() {
  const { contacto, redesSociales, direccion } = restaurante;

  const especialidades = [
    {
      titulo: "Cordero Lechal",
      descripcion: "Asado en horno de leña durante horas, con la piel dorada y crujiente y la carne tiernísima. Nuestra especialidad desde siempre.",
      img: "/img/cordero-lechal-asado-horno-lena.jpg",
      alt: "Cordero lechal asado en horno de leña",
    },
    {
      titulo: "Entrantes de la Casa",
      descripcion: "Ibéricos de bellota, queso curado de oveja, croquetas caseras, morcilla de arroz y los legendarios Judiones de la Granja.",
      img: "/img/entrantes-queso-croquetas-pimientos-ventresca.jpg",
      alt: "Entrantes: queso curado, croquetas, pimientos con ventresca",
    },
    {
      titulo: "Postres Caseros",
      descripcion: "Flan de huevo, Tarta de San Marcos, Ponche Segoviano, Cuajada, Arroz con leche. Todos elaborados en casa, todos del día.",
      img: "/img/tarta-san-marcos-casera-el-soportal.jpg",
      alt: "Tarta de San Marcos casera",
    },
  ];

  const galeriaHome = galeria.slice(0, 9);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[90vh] min-h-[600px] flex items-end" aria-label="Bienvenida">
        <Image
          src="/img/soportal-portico-plaza-mayor-pedraza.jpg"
          alt="Restaurante El Soportal — Plaza Mayor de Pedraza"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16 md:pb-24 w-full">
          <p className="section-subtitle text-brand-cream/80 mb-3">Plaza Mayor, 7 · Pedraza · Segovia</p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight max-w-2xl mb-6 md:mb-6">
            Asados de tradición<br />en horno de leña
          </h1>
          <p className="hidden md:block text-brand-cream/80 text-lg max-w-xl mb-8 leading-relaxed">
            Cordero lechal asado en nuestro horno de leña a la manera castellana, en el corazón de Pedraza, frente a la Plaza Mayor.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${contacto.telefonoRaw}`}
              className="btn-primary bg-brand-warm text-brand-dark hover:bg-brand-cream"
              aria-label={`Reservar llamando al ${contacto.telefono}`}
            >
              <PhoneIcon /> Reservar: {contacto.telefono}
            </a>
            <Link href="/carta" className="btn-outline text-white border-white/60 hover:bg-white hover:text-brand-dark">
              Ver la carta
            </Link>
          </div>
        </div>
      </section>



      {/* ESPECIALIDADES */}
      <section className="py-20 md:py-28 bg-brand-warm" aria-labelledby="especialidades-title">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="section-subtitle mb-3">Lo que nos hace únicos</p>
            <h2 id="especialidades-title" className="section-title">Nuestras especialidades</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {especialidades.map((e) => (
              <article key={e.titulo} className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={e.img}
                    alt={e.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-brand-dark mb-2">{e.titulo}</h3>
                  <p className="text-brand-dark/70 text-sm leading-relaxed">{e.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/carta" className="btn-primary">Ver carta completa</Link>
          </div>
        </div>
      </section>

      {/* HORNO — banner */}
      <section className="relative h-96 md:h-[500px] flex items-center" aria-label="El horno de leña">
        <Image
          src="/img/cordero-lechal-en-horno-lena-con-fuego.jpg"
          alt="Horno de leña encendido con cordero asándose"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center w-full">
          <p className="section-subtitle text-brand-cream/70 mb-4">La diferencia está en el fuego</p>
          <h2 className="font-serif text-3xl md:text-5xl text-white max-w-xl mx-auto leading-tight">
            El horno de leña: nuestro corazón
          </h2>
          <p className="text-white/70 mt-4 max-w-lg mx-auto text-base leading-relaxed">
            Cada mañana encendemos el horno. El cordero entra crudo y sale dorado, jugoso y perfumado. Sin atajos, sin prisa.
          </p>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="py-20 md:py-28 bg-brand-warm-2" aria-labelledby="galeria-title">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Una imagen vale más que mil palabras</p>
            <h2 id="galeria-title" className="section-title">El Soportal en imágenes</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {galeriaHome.map((img, i) => (
              <div
                key={img.id}
                className={`relative overflow-hidden ${i === 0 ? "col-span-2 md:col-span-1 row-span-2" : ""}`}
                style={{ aspectRatio: i === 0 ? "1/1.3" : "4/3" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={redesSociales.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label="Seguirnos en Instagram"
            >
              <InstagramIcon /> Síguenos en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* RESERVAS CTA */}
      <section className="bg-brand-warm py-20 md:py-28 border-t border-brand-cream" aria-labelledby="reservas-cta-title">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="section-subtitle mb-4">¿Listo para venir?</p>
          <h2 id="reservas-cta-title" className="section-title mb-4">Reserva tu mesa</h2>
          <p className="text-brand-dark/70 leading-relaxed mb-8">
            Las reservas se realizan únicamente por teléfono. Llámanos y te asesoramos sobre disponibilidad, menús de grupo y condiciones.
          </p>
          <div className="flex gap-3">
            <a
              href={`https://wa.me/${contacto.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-brand-dark border border-brand-cream/30 text-brand-cream py-4 text-sm font-bold tracking-wide uppercase"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={`tel:${contacto.telefonoRaw}`} className="flex-1 flex items-center justify-center gap-2 bg-brand-warm text-brand-dark btn-outline py-4 text-sm font-bold tracking-wide uppercase">
              <PhoneIcon /> {contacto.telefono}
            </a>
          </div>
          <p className="mt-6 text-sm text-brand-dark/50">
            {direccion.calle} · {direccion.localidad} · {direccion.provincia}
          </p>
        </div>
      </section>
    </>
  );
}

