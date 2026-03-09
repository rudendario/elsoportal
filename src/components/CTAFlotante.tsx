"use client";

import { restaurante } from "@/data/restaurante";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function CTAFlotante() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-brand-dark border-t border-brand-cream/20 px-4 py-3 flex gap-3"
      role="complementary"
      aria-label="Acciones rápidas"
    >
      <a
        href={`https://wa.me/${restaurante.contacto.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-brand-dark border border-brand-cream/30 text-brand-cream py-3 text-sm font-bold tracking-wide uppercase"
        aria-label="Contactar por WhatsApp"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
      <a
        href={`tel:${restaurante.contacto.telefonoRaw}`}
        className="flex-1 flex items-center justify-center gap-2 bg-brand-warm text-brand-dark py-3 text-sm font-bold tracking-wide uppercase"
        aria-label={`Llamar al ${restaurante.contacto.telefono}`}
      >
        <PhoneIcon />
        Reservar
      </a>
    </div>
  );
}

