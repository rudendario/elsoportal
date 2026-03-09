import Link from "next/link";
import Image from "next/image";
import { restaurante } from "@/data/restaurante";
import { InstagramIcon } from "@/components/Icons";

export default function Footer() {
  const { nombre, direccion, contacto, redesSociales } = restaurante;

  return (
    <footer className="bg-brand-dark text-brand-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 pb-24 md:pb-8">
        {/* Marca */}
        <div>
          <div className="flex flex-col items-start gap-3 mb-4">
            <Image
              src="/img/logo.png"
              alt="Logo El Soportal"
              width={72}
              height={72}
              className="object-contain brightness-0 invert"
            />
            <div>
              <p className="font-serif text-brand-warm text-lg leading-tight">
                El Soportal
              </p>
              <p className="text-brand-cream/60 text-xs tracking-widest uppercase">
                Pedraza · Segovia
              </p>
            </div>
          </div>
          <p className="text-brand-cream/70 text-sm leading-relaxed max-w-xs">
            Asador tradicional en la Plaza Mayor de Pedraza. Cordero lechal y
            cochinillo asados en horno de leña.
          </p>
          <a
            href={redesSociales.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-brand-cream/70 hover:text-brand-warm transition-colors text-sm"
            aria-label="Instagram El Soportal Pedraza"
          >
            <InstagramIcon />
            {redesSociales.instagramHandle}
          </a>
        </div>

        {/* Navegación */}
        <nav aria-label="Navegación del pie de página">
          <p className="text-brand-cream/40 text-xs tracking-widest uppercase mb-4">
            Páginas
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 md:flex-col md:gap-x-0 md:space-y-2">
            {[
              { label: "Inicio", href: "/" },
              { label: "Carta", href: "/carta" },
              { label: "Menús", href: "/menus" },
              { label: "Reservas", href: "/reservas" },
              { label: "Contacto", href: "/contacto" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-brand-cream/70 hover:text-brand-warm transition-colors text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div>
          <p className="text-brand-cream/40 text-xs tracking-widest uppercase mb-4">
            Contacto
          </p>
          <address className="not-italic space-y-3 text-sm text-brand-cream/70">
            <p>
              <span className="block text-brand-warm font-medium">
                {nombre}
              </span>
              {direccion.calle}
              <br />
              {direccion.cp} {direccion.localidad}, {direccion.provincia}
            </p>
            <p>
              <a
                href={`tel:${contacto.telefonoRaw}`}
                className="text-brand-warm hover:text-brand-cream transition-colors font-medium text-base tracking-wide"
                aria-label={`Llamar al ${contacto.telefono}`}
              >
                {contacto.telefono}
              </a>
            </p>
            <p>
              <a
                href={`https://wa.me/${contacto.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cream/70 hover:text-brand-warm transition-colors inline-flex items-center gap-1"
                aria-label="WhatsApp"
              >
                WhatsApp →
              </a>
            </p>
          </address>
        </div>
        <div className="md:col-span-3 flex flex-row flex-wrap gap-2 pt-6 text-xs text-brand-cream/35 sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} El Soportal. Todos los derechos
            reservados.
          </span>
          <span>
            Diseño y desarrollo:{" "}
            <a
              href="https://www.tusocioweb.es"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand-cream/60 transition-colors"
            >
              tusocioweb.es
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

